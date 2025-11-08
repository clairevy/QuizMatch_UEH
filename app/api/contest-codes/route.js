import { NextResponse } from 'next/server'
import { connect } from '../../../../lib/db'
import ContestCode from '../../../../models/ContestCode'

export async function GET(req) {
  const url = new URL(req.url)
  const contestId = url.searchParams.get('contestId')
  const code = url.searchParams.get('code')

  try {
    await connect()
    if (code && contestId) {
      const found = await ContestCode.findOne({ contestId: String(contestId), code: String(code) }).lean()
      if (!found) return NextResponse.json({ found: false }, { status: 200 })
      return NextResponse.json({ found: true, data: found }, { status: 200 })
    }

    if (contestId) {
      const list = await ContestCode.find({ contestId: String(contestId) }).sort({ createdAt: -1 }).lean()
      return NextResponse.json(list)
    }

    // Return recent codes if no query
    const recent = await ContestCode.find().sort({ createdAt: -1 }).limit(50).lean()
    return NextResponse.json(recent)
  } catch (err) {
    console.error('contest-codes GET error', err)
    return NextResponse.json({ error: err.message || 'DB error' }, { status: 500 })
  }
}

export async function POST(req) {
  try {
    const body = await req.json()
    const { contestId, code, userName, userEmail, meta } = body
    if (!contestId || !code) {
      return NextResponse.json({ error: 'contestId and code are required' }, { status: 400 })
    }
    await connect()
    const doc = await ContestCode.create({ contestId: String(contestId), code: String(code), userName, userEmail, meta })
    return NextResponse.json({ ok: true, data: doc })
  } catch (err) {
    console.error('contest-codes POST error', err)
    return NextResponse.json({ error: err.message || 'DB error' }, { status: 500 })
  }
}
