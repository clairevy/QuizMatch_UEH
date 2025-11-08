import { NextResponse } from 'next/server'
import fs from 'fs/promises'
import path from 'path'
import { connect } from '../../../lib/db'
import Contest from '../../../models/Contest'

// Server-side proxy and normalizer for youthquiz contests
// It unwraps nested response shapes and returns a stable array of contests
export async function GET() {
  const upstream = 'https://youthquiz.ueh.edu.vn/api/contest/all'
  try {
    const res = await fetch(upstream, { next: { revalidate: 3600 } })
    if (!res.ok) {
      return NextResponse.json({ error: 'Upstream returned ' + res.status }, { status: res.status })
    }
    const data = await res.json()

    // upstream may return { success:true, result:{ contests: [...] } }
    let raw = []
    if (data && Array.isArray(data)) {
      raw = data
    } else if (data && data.result && Array.isArray(data.result.contests)) {
      raw = data.result.contests
    } else if (data && Array.isArray(data.contests)) {
      raw = data.contests
    }

    // Helper: parse dd/mm/yyyy into a Date (end of day)
    const parseDMY = (s) => {
      if (!s || typeof s !== 'string') return null
      const parts = s.split(/\D+/).filter(Boolean)
      if (parts.length !== 3) return null
      const [d, m, y] = parts.map(Number)
      if (!d || !m || !y) return null
      return new Date(y, m - 1, d, 23, 59, 59)
    }

    // Helper to build remote image URL when upstream returns filenames
    const makeImageUrl = (val) => {
      if (!val) return null
      if (String(val).startsWith('http')) return val
      return `https://youthquiz.ueh.edu.vn/uploads/${val}`
    }

    // Helper to fetch image bytes and return { buffer, mime }
    const fetchImageBytes = async (imgUrl) => {
      try {
        if (!imgUrl) return null
        const r = await fetch(imgUrl)
        if (!r.ok) throw new Error('Image fetch failed ' + r.status)
        const contentType = r.headers.get('content-type') || 'image/png'
        const arr = await r.arrayBuffer()
        return { buffer: Buffer.from(arr), mime: contentType }
      } catch (err) {
        console.warn('Could not fetch image', imgUrl, err.message)
        return null
      }
    }

    // Map upstream fields to a predictable shape the client expects, and collect image bytes
    const normalized = []
    for (const c of raw) {
      const id = c.id ?? c._id ?? null
      const name = c.name ?? c.title ?? 'Untitled'
      const startTime = c.startDate ?? c.startTime ?? null
      const endTime = c.endDate ?? c.endTime ?? null

      // Determine a simple status string for UI
      let status = 'closed'
      if (c.playStatus === 1 || c.status === 2 || String(c.status).toLowerCase() === 'open') status = 'ongoing'
      else if (c.status === 1 || String(c.status).toLowerCase() === 'upcoming') status = 'upcoming'

      // If end date exists and is before now, mark as past
      const parsedEnd = parseDMY(endTime)
      const now = new Date()
      if (parsedEnd && parsedEnd < now) {
        status = 'past'
      }

      const url = c.url ?? `https://youthquiz.ueh.edu.vn/contest/${id}`

      const remoteBanner = makeImageUrl(c.bannerImage || c.backgroundImage || c.coverImage)
      const remoteCover = makeImageUrl(c.coverImage || c.bannerImage)

      // Attempt to fetch images and keep bytes for DB storage
      const [bannerFetched, coverFetched] = await Promise.all([fetchImageBytes(remoteBanner), fetchImageBytes(remoteCover)])

      const bannerImage = remoteBanner
      const coverImage = remoteCover

      normalized.push({ id, name, startTime, endTime, status, url, bannerImage, coverImage, bannerFetched, coverFetched, raw: c })
    }

    // Remove any previously cached public images (one-time cleanup)
    try {
      const cachedDir = path.join(process.cwd(), 'public', 'contest-images')
      await fs.rm(cachedDir, { recursive: true, force: true })
      console.info('Removed old public/contest-images cache (if existed).')
    } catch (e) {
      // non-fatal
    }

    // Upsert normalized contests into MongoDB collection `contests`, storing image bytes into DB
    try {
      await connect()
      for (const ci of normalized) {
        const filter = { contestId: String(ci.id) }
        const update = {
          $set: {
            name: ci.name,
            startTime: ci.startTime,
            endTime: ci.endTime,
            status: ci.status,
            url: ci.url,
            bannerImage: ci.bannerImage,
            coverImage: ci.coverImage,
            raw: ci.raw,
            updatedAt: new Date(),
          },
          $setOnInsert: { createdAt: new Date() },
        }

        // Attach binary image data if fetched
        if (ci.bannerFetched && ci.bannerFetched.buffer) {
          update.$set.bannerImageData = ci.bannerFetched.buffer
          update.$set.bannerImageType = ci.bannerFetched.mime
        }
        if (ci.coverFetched && ci.coverFetched.buffer) {
          update.$set.coverImageData = ci.coverFetched.buffer
          update.$set.coverImageType = ci.coverFetched.mime
        }

        await Contest.updateOne(filter, update, { upsert: true })
      }

      // Return latest records from DB for stability; convert binary to data URLs for client
      const fromDb = await Contest.find({}).sort({ updatedAt: -1 }).lean()
      const mapped = fromDb.map((d) => {
        const doc = { ...d }
        if (d.bannerImageData && d.bannerImageType) {
          try {
            doc.bannerImage = `data:${d.bannerImageType};base64,${Buffer.from(d.bannerImageData).toString('base64')}`
          } catch (e) {
            doc.bannerImage = d.bannerImage
          }
        }
        if (d.coverImageData && d.coverImageType) {
          try {
            doc.coverImage = `data:${d.coverImageType};base64,${Buffer.from(d.coverImageData).toString('base64')}`
          } catch (e) {
            doc.coverImage = d.coverImage
          }
        }
        // Remove heavy binary fields from JSON response
        delete doc.bannerImageData
        delete doc.coverImageData
        return doc
      })

      return NextResponse.json(mapped)
    } catch (dbErr) {
      console.error('DB upsert error for contests:', dbErr)
      // If DB fails, fall back to returning normalized data (without persistence)
      // Strip fetched buffers for safety
      const safe = normalized.map((ci) => ({ ...ci, bannerFetched: undefined, coverFetched: undefined }))
      return NextResponse.json(safe)
    }

    return NextResponse.json(normalized)
  } catch (err) {
    console.error('Proxy fetch error:', err)
    return NextResponse.json({ error: err.message || 'Fetch failed' }, { status: 502 })
  }
}
