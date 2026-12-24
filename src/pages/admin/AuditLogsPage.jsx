// OWNER: មុត ភិរ៉ាក់នាន់ ONLY — Form 12 (A5): Immutable Audit Logs (Read-Only)
import { useEffect, useState } from 'react';
import { adminApi } from '../../services/adminApi';

export function AuditLogsPage() {
  const [logs, setLogs] = useState([]);
  const [userId, setUserId] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  async function load(uid = '') {
    try {
      setLoading(true);
      setError('');
      const r = uid ? await adminApi.getAuditLogsByUser(uid) : await adminApi.getAuditLogs();
      setLogs(r.data || []);
    } catch (err) {
      setError(err.message || 'មិនអាចទាញ Audit Logs បានទេ!');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  return (
    <div className="bg-white p-6 rounded-2xl border border-sky-200 shadow-sm space-y-4">
      <div className="flex flex-wrap gap-3 justify-between items-center">
        <h2 className="text-lg font-bold text-[#0C4A6E]">កំណត់ត្រាសវនកម្មសន្តិសុខ (Immutable Audit Logs)</h2>
        <div className="flex gap-2">
          <input value={userId} onChange={(e) => setUserId(e.target.value)} placeholder="Filter User ID..."
            className="px-3 py-1.5 border border-sky-200 rounded-xl text-sm w-36" />
          <button onClick={() => load(userId.trim())} className="px-3.5 py-1.5 bg-[#0284C7] text-white font-bold rounded-xl text-sm">Filter</button>
          <button onClick={() => { setUserId(''); load(''); }} className="px-3.5 py-1.5 bg-sky-100 text-[#0369A1] font-bold rounded-xl text-sm">↻ ទាំងអស់</button>
        </div>
      </div>
      {error && <div className="p-3 rounded-xl bg-rose-50 text-rose-700 text-sm">{error}</div>}
      {loading ? <div className="text-sm text-slate-500">កំពុងផ្ទុក...</div> : (
        <table className="w-full text-xs">
          <thead><tr className="bg-sky-50 text-left text-[#0C4A6E]"><th className="p-2">ពេលវេលា</th><th className="p-2">អ្នកប្រើ</th><th className="p-2">សកម្មភាព</th><th className="p-2">ព័ត៌មានលម្អិត</th><th className="p-2">ស្ថានភាព</th></tr></thead>
          <tbody>
            {logs.map((l) => (
              <tr key={l.id} className="border-t border-slate-100">
                <td className="p-2 font-mono">{l.timestamp}</td>
                <td className="p-2 font-semibold">{l.username}</td>
                <td className="p-2 font-bold text-[#0284C7]">{l.action}</td>
                <td className="p-2">{l.details}</td>
                <td className="p-2">
                  <span className={`px-2 py-0.5 rounded-full font-bold ${l.status === 'SUCCESS' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                    {l.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}