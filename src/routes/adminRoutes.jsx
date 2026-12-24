// OWNER: មុត ភិរ៉ាក់នាន់ ONLY — ហាម ម៉េងទី កែ ឬ លុប!
import { Navigate, Route } from 'react-router-dom';
import Layout from '../components/Layout';
import { SystemMetricsPage } from '../pages/admin/SystemMetricsPage';
import { AdminUsersPage } from '../pages/admin/AdminUsersPage';
import RolesPage from '../pages/admin/RolesPage';
import RoomsGpsPage from '../pages/admin/RoomsGpsPage';
import { AuditLogsPage } from '../pages/admin/AuditLogsPage';

function RequireAdmin({ children }) {
  const token = localStorage.getItem('smartattend_token');
  const user = JSON.parse(localStorage.getItem('smartattend_user') || '{}');
  const role = String(user.role || '').replace('ROLE_', '').toUpperCase();

  if (!token) return <Navigate to="/login" replace />;
  if (role === 'TEACHER') return <Navigate to="/teacher/dashboard" replace />;
  if (role !== 'ADMIN') return <Navigate to="/login" replace />;

  return <Layout role="ADMIN">{children}</Layout>;
}

export const adminRoutes = (
  <>
    <Route path="/admin/metrics" element={<RequireAdmin><SystemMetricsPage /></RequireAdmin>} />
    <Route path="/admin/users" element={<RequireAdmin><AdminUsersPage /></RequireAdmin>} />
    <Route path="/admin/roles" element={<RequireAdmin><RolesPage /></RequireAdmin>} />
    <Route path="/admin/rooms" element={<RequireAdmin><RoomsGpsPage /></RequireAdmin>} />
    <Route path="/admin/audit-logs" element={<RequireAdmin><AuditLogsPage /></RequireAdmin>} />
  </>
);