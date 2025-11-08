"use client";

import React, { useEffect, useState } from "react";

function Modal({ open, onClose, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg max-w-lg w-full p-6 shadow-lg">
        <div className="flex justify-end">
          <button className="text-gray-500" onClick={onClose}>
            Đóng
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export default function ContestList() {
  const [contests, setContests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContest, setModalContest] = useState(null);
  const [codeInput, setCodeInput] = useState("");
  const [verifyResult, setVerifyResult] = useState(null);
  const [saveName, setSaveName] = useState("");
  const [saveEmail, setSaveEmail] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);
    fetch("/api/competitions")
      .then((res) => {
        if (!res.ok) throw new Error(`Upstream returned ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (!mounted) return;
        setContests(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        if (!mounted) return;
        console.error("Lỗi fetch API:", err);
        setError(err.message || String(err));
      })
      .finally(() => {
        if (!mounted) return;
        setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const openResultsModal = (contest) => {
    setModalContest(contest);
    setCodeInput("");
    setVerifyResult(null);
    setSaveName("");
    setSaveEmail("");
    setModalOpen(true);
  };

  const tryVerify = async () => {
    if (!modalContest || !codeInput) return;
    setVerifyResult({ loading: true });
    try {
      const res = await fetch(
        `/api/contest-codes?contestId=${encodeURIComponent(modalContest.id)}&code=${encodeURIComponent(codeInput)}`
      );
      const data = await res.json();
      if (data && data.found) {
        setVerifyResult({ ok: true, data: data.data });
      } else {
        setVerifyResult({ ok: false });
      }
    } catch (err) {
      setVerifyResult({ error: err.message || String(err) });
    }
  };

  const saveCode = async () => {
    if (!modalContest || !codeInput) return;
    setSaving(true);
    try {
      const res = await fetch("/api/contest-codes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contestId: modalContest.id, code: codeInput, userName: saveName, userEmail: saveEmail }),
      });
      const data = await res.json();
      if (data && data.ok) {
        setVerifyResult({ ok: true, data: data.data });
      } else {
        setVerifyResult({ error: data.error || "Không lưu được mã" });
      }
    } catch (err) {
      setVerifyResult({ error: err.message || String(err) });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="text-center mt-4">Đang tải dữ liệu...</p>;
  if (error)
    return (
      <div className="text-center mt-4 text-red-600">
        <p>Có lỗi khi tải danh sách cuộc thi: {error}</p>
        <p>Hãy thử lại sau hoặc kiểm tra console để biết chi tiết.</p>
      </div>
    );

  if (!contests || contests.length === 0) return <p className="text-center mt-4">Không tìm thấy cuộc thi nào.</p>;

  return (
    <>
      <div className="space-y-4 mt-6">
        {contests.map((contest) => {
          const isOpen = contest.status === "ongoing" || contest.status === "upcoming";
          const isPast = contest.status === "past";

          const containerClass = isPast
            ? "bg-gray-50 border-gray-300"
            : isOpen
            ? "bg-green-50 border-green-400"
            : "bg-yellow-50 border-yellow-400";

          const image = contest.bannerImage || contest.coverImage || null;

          return (
            <div
              key={contest.id}
              className={`p-4 border rounded-lg shadow flex flex-col md:flex-row justify-between items-start md:items-center transition-colors ${containerClass}`}
            >
              <div className="mb-2 md:mb-0 flex items-center gap-4 w-full">
                {image ? (
                  <img src={image} alt={contest.name} className="w-28 h-20 object-cover rounded" />
                ) : (
                  <div className="w-28 h-20 rounded bg-gray-100 flex items-center justify-center text-sm text-gray-400">No image</div>
                )}
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h2 className="text-lg font-bold">{contest.name}</h2>
                    {isPast && <span className="text-sm px-2 py-1 rounded bg-gray-200 text-gray-700">Đã diễn ra</span>}
                  </div>
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold">Bắt đầu:</span> {contest.startTime || contest.startDate || "-"}
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold">Kết thúc:</span> {contest.endTime || contest.endDate || "-"}
                  </p>
                  <p className="text-sm">
                    <strong>Trạng thái:</strong>{" "}
                    <span className={isPast ? "text-gray-700" : isOpen ? "text-green-700" : "text-yellow-700"}>
                      {String(contest.status).toUpperCase()}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex gap-3 mt-4 md:mt-0">
                <a href={contest.url} target="_blank" rel="noopener noreferrer" className={`px-4 py-2 rounded-lg font-semibold ${isPast ? "bg-gray-400 text-white" : "bg-primary text-white"}`}>
                  Đăng ký / Tham gia
                </a>
                <button onClick={() => openResultsModal(contest)} className={`px-4 py-2 rounded-lg font-semibold ${isPast ? "bg-gray-500 text-white hover:bg-gray-600" : "bg-yellow-500 text-white hover:bg-yellow-600"}`}>
                  Xem kết quả
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
        {modalContest ? (
          <div>
            <h3 className="text-xl font-bold mb-2">{modalContest.name}</h3>
            <p className="text-sm text-gray-600 mb-4">Nhập mã thi để xem kết quả hoặc lưu mã của bạn.</p>
            <div className="flex gap-2 mb-3">
              <input value={codeInput} onChange={(e) => setCodeInput(e.target.value)} placeholder="Mã thi / code" className="flex-1 border p-2 rounded" />
              <button onClick={tryVerify} className="px-4 py-2 rounded bg-blue-600 text-white">Kiểm tra</button>
            </div>

            {verifyResult && verifyResult.loading && <p>Đang kiểm tra...</p>}
            {verifyResult && verifyResult.ok && (
              <div className="p-3 bg-green-50 rounded mb-3">
                Mã hợp lệ. Thông tin: <pre className="text-xs">{JSON.stringify(verifyResult.data, null, 2)}</pre>
              </div>
            )}
            {verifyResult && verifyResult.ok === false && (
              <div className="p-3 bg-yellow-50 rounded mb-3">Không tìm thấy mã. Bạn có thể lưu mã này để dễ truy xuất sau.</div>
            )}
            {verifyResult && verifyResult.error && <div className="p-3 bg-red-50 rounded mb-3 text-red-700">Lỗi: {verifyResult.error}</div>}

            <div className="border-t pt-3">
              <h4 className="font-semibold mb-2">Lưu mã của bạn</h4>
              <input value={saveName} onChange={(e) => setSaveName(e.target.value)} placeholder="Tên của bạn" className="w-full border p-2 rounded mb-2" />
              <input value={saveEmail} onChange={(e) => setSaveEmail(e.target.value)} placeholder="Email (tuỳ chọn)" className="w-full border p-2 rounded mb-2" />
              <div className="flex gap-2">
                <button onClick={saveCode} disabled={saving} className="px-4 py-2 rounded bg-green-600 text-white">{saving ? "Đang lưu..." : "Lưu mã"}</button>
                <button onClick={() => { setModalOpen(false); }} className="px-4 py-2 rounded border">Đóng</button>
              </div>
            </div>
          </div>
        ) : (
          <p>Không có cuộc thi được chọn.</p>
        )}
      </Modal>
    </>
  );
}
