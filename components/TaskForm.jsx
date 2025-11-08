"use client"
import { useState, useEffect } from 'react'

export default function TaskForm() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    cccd: '',
    mssv: '',
    lop: '',
    khoahoc: '',
    truong: '',
    title: '',
    subject: '',
    price: '',
    helperId: 'helper1'
  })
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [qrUrl, setQrUrl] = useState(null)

  const receivers = [
    { id: 'helper1', name: 'Người nhận A' },
    { id: 'helper2', name: 'Người nhận B' }
  ]

  useEffect(() => {
    if (!file) return setPreview(null)
    const url = URL.createObjectURL(file)
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [file])

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    setQrUrl(null)
    try {
      let proofUrl = ''
      if (file) {
        const fd = new FormData()
        fd.append('file', file)
        const up = await fetch('/api/upload', { method: 'POST', body: fd })
        if (!up.ok) throw new Error('Upload failed: ' + (await up.text()))
        const data = await up.json()
        proofUrl = data.url
      }

      const payload = {
        title: form.title,
        subject: form.subject,
        price: Number(form.price || 0),
        helperId: form.helperId,
        client: {
          fullName: form.fullName,
          email: form.email,
          cccd: form.cccd,
          mssv: form.mssv,
          lop: form.lop,
          khoahoc: form.khoahoc,
          truong: form.truong
        },
        proofUrl
      }

      const res = await fetch('/api/tasks/new', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload)
      })
      if (!res.ok) throw new Error('Create task failed: ' + (await res.text()))
      await res.json()
      setMessage('Tạo yêu cầu thành công!')

      const qres = await fetch(`/api/payment/qr?receiverId=${encodeURIComponent(form.helperId)}`)
      if (qres.ok) {
        const qj = await qres.json()
        setQrUrl(qj.qrImageUrl)
      }
    } catch (err) {
      setMessage(err.message || String(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl mx-auto bg-white p-6 rounded shadow-sm">
      <h2 className="text-xl font-semibold mb-4">Thông tin thí sinh</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="form-control">
          <label className="label"><span className="label-text">Họ và tên</span></label>
          <input name="fullName" value={form.fullName} onChange={handleChange} required className="input input-bordered" />
        </div>
        <div className="form-control">
          <label className="label"><span className="label-text">Email</span></label>
          <input name="email" type="email" value={form.email} onChange={handleChange} required className="input input-bordered" />
        </div>

        <div className="form-control">
          <label className="label"><span className="label-text">CCCD</span></label>
          <input name="cccd" value={form.cccd} onChange={handleChange} required className="input input-bordered" />
        </div>
        <div className="form-control">
          <label className="label"><span className="label-text">MSSV</span></label>
          <input name="mssv" value={form.mssv} onChange={handleChange} className="input input-bordered" />
        </div>

        <div className="form-control">
          <label className="label"><span className="label-text">Lớp</span></label>
          <input name="lop" value={form.lop} onChange={handleChange} className="input input-bordered" />
        </div>
        <div className="form-control">
          <label className="label"><span className="label-text">Khóa</span></label>
          <input name="khoahoc" value={form.khoahoc} onChange={handleChange} className="input input-bordered" />
        </div>

        <div className="form-control md:col-span-2">
          <label className="label"><span className="label-text">Trường</span></label>
          <input name="truong" value={form.truong} onChange={handleChange} className="input input-bordered" />
        </div>
      </div>

      <h2 className="text-xl font-semibold my-4">Yêu cầu</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="form-control md:col-span-2">
          <label className="label"><span className="label-text">Tiêu đề</span></label>
          <input name="title" value={form.title} onChange={handleChange} required className="input input-bordered" />
        </div>
        <div className="form-control">
          <label className="label"><span className="label-text">Môn/Subject</span></label>
          <input name="subject" value={form.subject} onChange={handleChange} className="input input-bordered" />
        </div>
        <div className="form-control">
          <label className="label"><span className="label-text">Giá (VND)</span></label>
          <input name="price" type="number" value={form.price} onChange={handleChange} className="input input-bordered" />
        </div>

        <div className="form-control">
          <label className="label"><span className="label-text">Người nhận (QR tĩnh)</span></label>
          <select name="helperId" value={form.helperId} onChange={handleChange} className="select select-bordered">
            {receivers.map((r) => (
              <option key={r.id} value={r.id}>{r.name}</option>
            ))}
          </select>
        </div>

        <div className="form-control">
          <label className="label"><span className="label-text">Minh chứng (ảnh/PDF)</span></label>
          <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} className="file-input file-input-bordered" />
          {preview && (<img src={preview} alt="preview" className="mt-2 max-h-40 object-contain" />)}
        </div>
      </div>

      <div className="mt-6 flex items-center gap-4">
        <button type="submit" disabled={loading} className="btn btn-primary">
          {loading ? 'Đang gửi...' : 'Gửi yêu cầu'}
        </button>
        {message && <div className="text-sm text-green-600">{message}</div>}
      </div>

      {qrUrl && (
        <div className="mt-6 bg-gray-50 p-4 rounded">
          <h3 className="font-medium mb-2">QR VNPay tĩnh cho người nhận</h3>
          <p className="text-sm text-gray-600 mb-2">Nếu bạn dùng tĩnh, đặt file ảnh QR ở <code>/public/vnpay/qr_{form.helperId}.png</code></p>
          <img src={qrUrl} alt="VNPay QR" className="max-w-xs" />
        </div>
      )}
    </form>
  )
}
