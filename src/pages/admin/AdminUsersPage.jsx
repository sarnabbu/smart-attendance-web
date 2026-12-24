// OWNER: មុត ភិរ៉ាក់នាន់ ONLY — Form 09 (A2): Users & Student Directory
import { useEffect, useState } from 'react';
import { adminApi } from '../../services/adminApi';

export function AdminUsersPage() {
  const [roles, setRoles] = useState([]);
  const [students, setStudents] = useState([]);
  const [q, setQ] = useState('');
  const [form, setForm] = useState({ name: '', email: '', password: '', roleId: 2, phone: '', employeeCode: '' });
  const [msg, setMsg] = useState('');

  async function loadStudents(query = '') {
    try {
      const r = await adminApi.getStudents(query);
      setStudents(r.data || []);
    } catch { /* ignore */ }
  }

  useEffect(() => {
    adminApi.getRoles().then((r) => setRoles(r.data || [])).catch(() => {});
    loadStudents();
  }, []);

  async function handleCreate(e) {
    e.preventDefault();
    try {
      await adminApi.createUser({ ...form, roleId: Number(form.roleId) });
      setMsg('✅ បង្កើតគណនីជោគជ័យ!');
      setForm({ name: '', email: '', password: '', roleId: 2, phone: '', employeeCode: '' });
      loadStudents(q);
    } catch (err) {
      setMsg(`❌ ${err.message || 'បរាជ័យ'}`);
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleCreate} className="bg-white p-6 rounded-2xl border border-sky-200 shadow-sm space-y-3 max-w-3xl">
        <h2 className="text-lg font-bold text-[#0C4A6E]">បង្កើតគណនីគ្រូ / Admin / សិស្សថ្មី</h2>
        {msg && <div className="p-2.5 rounded-xl bg-sky-50 text-[#0369A1] text-sm font-semibold">{msg}</div>}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input placeholder="ឈ្មោះពេញ *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="p-2.5 border border-sky-200 rounded-xl" />
          <input type="email" placeholder="Email *" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className="p-2.5 border border-sky-200 rounded-xl" />
          <input type="password" placeholder="Password (>= 8 ខ្ទង់) *" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required minLength={8} className="p-2.5 border border-sky-200 rounded-xl" />
          <select value={form.roleId} onChange={(e) => setForm({ ...form, roleId: e.target.value })} className="p-2.5 border border-sky-200 rounded-xl">
            {roles.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
          <input placeholder="លេខទូរស័ព្ទ" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="p-2.5 border border-sky-200 rounded-xl" />
          <input placeholder="Employee Code (EMP-001)" value={form.employeeCode} onChange={(e) => setForm({ ...form, employeeCode: e.target.value })} className="p-2.5 border border-sky-200 rounded-xl" />
        </div>
        <button type="submit" className="px-5 py-2.5 rounded-xl bg-[#0284C7] text-white font-bold">+ បង្កើតគណនី</button>
      </form>

      <div className="bg-white p-6 rounded-2xl border border-sky-200 shadow-sm space-y-4">
        <div className="flex flex-wrap gap-3 items-center justify-between">
          <h3 className="text-base font-bold text-[#0C4A6E]">បញ្ជីនិស្សិតក្នុងប្រព័ន្ធ ({students.length} នាក់)</h3>
          <div className="flex gap-2">
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ស្វែងរកតាម ឈ្មោះ, កាត, ទូរស័ព្ទ, ជំនាញ..."
              className="px-3.5 py-2 border border-sky-200 rounded-xl text-sm w-64" />
            <button onClick={() => loadStudents(q)} className="px-4 py-2 bg-[#0284C7] text-white font-bold rounded-xl text-sm">ស្វែងរក</button>
          </div>
        </div>
        <table className="w-full text-sm">
          <thead><tr className="bg-sky-50 text-left text-[#0C4A6E]"><th className="p-2.5">ឈ្មោះ</th><th className="p-2.5">កាត BBU</th><th className="p-2.5">លេខទូរស័ព្ទ</th><th className="p-2.5">ស្ថានភាព</th></tr></thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id} className="border-t border-slate-100">
                <td className="p-2.5 font-semibold">{s.name}</td>
                <td className="p-2.5 font-mono text-xs">{s.studentCode || 'បណ្ដោះអាសន្ន'}</td>
                <td className="p-2.5">{s.phone || '-'}</td>
                <td className="p-2.5"><span className="px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700">{s.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}