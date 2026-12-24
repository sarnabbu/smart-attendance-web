// OWNER: មុត ភិរ៉ាក់នាន់ ONLY — Form 08 (A1): System Telemetry
import { useEffect, useState } from 'react';
import { adminApi } from '../../services/adminApi';

export function SystemMetricsPage() {
  const [m, setM] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  async function load() {
    try {
      setError('');
      const r = await adminApi.getMetrics();
      setM(r.data);
    } catch (err) {
      setError(err.message || 'មិនអាចទាញទិន្នន័យសុខភាពប្រព័ន្ធបានទេ!');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    const t = setInterval(load, 10000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-[#0C4A6E]">សុខភាពប្រព័ន្ធ (System Telemetry)</h2>
        <button onClick={load} className="px-4 py-2 rounded-xl bg-[#0284C7] text-white text-sm font-bold">
          ↻ Refresh
        </button>
      </div>
      {error && <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">{error}</div>}
      {loading && !m ? (
        <div className="p-6 bg-white rounded-2xl border border-sky-200">កំពុងទាញទិន្នន័យប្រព័ន្ធ...</div>
      ) : m && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            ['ស្ថានភាព Server', m.status || 'UP'],
            ['PostgreSQL Ping', `${m.dbPingMs ?? '-'} ms`],
            ['Redis Ping', `${m.redisPingMs ?? '-'} ms`],
            ['អ្នកប្រើប្រាស់សរុប', m.totalUsers ?? 0],
            ['វគ្គវត្តមានសរុប', m.totalSessions ?? 0],
          ].map(([label, val], i) => (
            <div key={i} className="bg-white p-5 rounded-2xl border border-sky-200 shadow-sm">
              <div className="text-xs text-slate-500 font-semibold">{label}</div>
              <div className="text-2xl font-extrabold text-[#0284C7] mt-1">{val}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}