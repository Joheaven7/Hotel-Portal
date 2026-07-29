import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from '../../frontend/src/store/authStore';
import { setupSocketConnection, disconnectSocket } from '../../frontend/src/services/socket';
import ToastProvider from '../../frontend/src/components/ToastProvider';

// ── Pages ──────────────────────────────────────────────────────────────
import LoginPage from '../../frontend/src/pages/LoginPage';
import NotFoundPage from '../../frontend/src/pages/NotFoundPage';

// Dashboards
const SuperAdminDashboard = React.lazy(() => import('../../frontend/src/pages/dashboards/SuperAdminDashboard'));
const AdminDashboard = React.lazy(() => import('../../frontend/src/pages/dashboards/AdminDashboard'));
const ManagerDashboard = React.lazy(() => import('../../frontend/src/pages/dashboards/ManagerDashboard'));
const AccountantDashboard = React.lazy(() => import('../../frontend/src/pages/dashboards/AccountantDashboard'));
const StaffDashboard = React.lazy(() => import('../../frontend/src/pages/dashboards/StaffDashboard'));
const HRDashboard = React.lazy(() => import('../../frontend/src/pages/dashboards/HRDashboard'));
const ProfilePage = React.lazy(() => import('../../frontend/src/pages/ProfilePage'));

// Management pages
const RoomsPage = React.lazy(() => import('../../frontend/src/pages/RoomsPage'));
const HallsPage = React.lazy(() => import('../../frontend/src/pages/HallsPage'));
const RoomTypesPage = React.lazy(() => import('../../frontend/src/pages/RoomTypesPage'));
const HallTypesPage = React.lazy(() => import('../../frontend/src/pages/HallTypesPage'));
const ReservationsPage = React.lazy(() => import('../../frontend/src/pages/ReservationsPage'));
const PaymentsPage = React.lazy(() => import('../../frontend/src/pages/PaymentsPage'));
const PayrollPage = React.lazy(() => import('../../frontend/src/pages/PayrollPage'));
const MaintenancePage = React.lazy(() => import('../../frontend/src/pages/MaintenancePage'));
const UsersPage = React.lazy(() => import('../../frontend/src/pages/UsersPage'));
const DepartmentsPage = React.lazy(() => import('../../frontend/src/pages/DepartmentsPage'));
const RolesPage = React.lazy(() => import('../../frontend/src/pages/RolesPage'));
const PermissionsPage = React.lazy(() => import('../../frontend/src/pages/PermissionsPage'));
const ReportsPage = React.lazy(() => import('../../frontend/src/pages/ReportsPage'));
const AuditLogsPage = React.lazy(() => import('../../frontend/src/pages/AuditLogsPage'));
const ComplaintsPage = React.lazy(() => import('../../frontend/src/pages/ComplaintsPage'));
const InvoicePage = React.lazy(() => import('../../frontend/src/pages/InvoicePage'));

const ChatPage = React.lazy(() => import('../../frontend/src/pages/ChatPage'));
const HousekeepingPage = React.lazy(() => import('../../frontend/src/pages/HousekeepingPage'));

// Restaurant / Kitchen / Room Service
const RestaurantPage = React.lazy(() => import('../../frontend/src/pages/RestaurantPage'));
const KitchenDashboard = React.lazy(() => import('../../frontend/src/pages/dashboards/KitchenDashboard'));
const RoomServiceDashboard = React.lazy(() => import('../../frontend/src/pages/dashboards/RoomServiceDashboard'));

// ── Layout & guards ───────────────────────────────────────────────────────────
import ProtectedRoute, { RoleRoute, PermissionRoute } from '../../frontend/src/components/ProtectedRoute';
import DashboardLayout from '../../frontend/src/components/DashboardLayout';

// ── Role groups ───────────────────────────────────────────────────────────────
const ALL_STAFF = ['SUPER_ADMIN', 'ADMIN', 'MANAGER', 'HR', 'ACCOUNTANT', 'STAFF'];
const MGMT = ['SUPER_ADMIN', 'ADMIN', 'MANAGER'];
const OPS = ['SUPER_ADMIN', 'ADMIN', 'MANAGER', 'STAFF'];
const FIN = ['SUPER_ADMIN', 'ADMIN', 'MANAGER', 'ACCOUNTANT'];
const CUST_FIN = ['SUPER_ADMIN', 'ADMIN', 'MANAGER', 'ACCOUNTANT']; // No customer in portal

const W = ({ roles, children }) => (
  <RoleRoute allowedRoles={roles}>
    <DashboardLayout>{children}</DashboardLayout>
  </RoleRoute>
);

const WP = ({ permission, children }) => (
  <PermissionRoute permission={permission}>
    <DashboardLayout>{children}</DashboardLayout>
  </PermissionRoute>
);

function App() {
  const { token, loadUser, isInitialized } = useAuthStore();

  useEffect(() => { loadUser(); }, []);

  useEffect(() => {
    if (token) {
      setupSocketConnection(token);
    } else {
      disconnectSocket();
    }
  }, [token]);

  if (!isInitialized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <Router>
      <ToastProvider />

      <React.Suspense fallback={
        <div className="min-h-screen flex flex-col items-center justify-center bg-background transition-colors duration-300">
          <div className="w-12 h-12 border-4 border-[#F2B705]/20 border-t-[#F2B705] rounded-full animate-spin mb-4" />
          <p className="text-text-secondary/60 text-xs tracking-widest uppercase animate-pulse">Loading Portal...</p>
        </div>
      }>
        <Routes>

        <Route path="/login" element={<LoginPage />} />
        
        {/* Default redirect to dashboard */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        {/* ── Invoice viewer (full-page, no sidebar) ─────────────────────── */}
        <Route path="/invoices/:paymentId"
          element={<ProtectedRoute><InvoicePage /></ProtectedRoute>}
        />

        {/* ── Chat (full-page, no sidebar — staff only) ──────────────────── */}
        <Route path="/chat"
          element={
            <PermissionRoute permission="chat.private">
              <DashboardLayout><ChatPage /></DashboardLayout>
            </PermissionRoute>
          }
        />

        {/* ── Housekeeping (full-page, no sidebar — mobile-first) ────────── */}
        <Route path="/housekeeping"
          element={
            <PermissionRoute permission="rooms.view">
              <DashboardLayout><HousekeepingPage /></DashboardLayout>
            </PermissionRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <DashboardLayout><ProfilePage /></DashboardLayout>
            </ProtectedRoute>
          }
        />

        {/* ── Dashboard (auto-routes by role) ────────────────────────────── */}
        <Route path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout><DashboardRouter /></DashboardLayout>
            </ProtectedRoute>
          }
        />

        {/* ── Role-specific dashboards ────────────────────────────── */}
        <Route path="/dashboard/superadmin" element={<W roles={['SUPER_ADMIN']}><SuperAdminDashboard /></W>} />
        <Route path="/dashboard/admin" element={<W roles={MGMT}><AdminDashboard /></W>} />
        <Route path="/dashboard/manager" element={<W roles={MGMT}><ManagerDashboard /></W>} />
        <Route path="/dashboard/hr" element={<W roles={['SUPER_ADMIN', 'HR']}><HRDashboard /></W>} />
        <Route path="/dashboard/accountant" element={<W roles={FIN}><AccountantDashboard /></W>} />
        <Route path="/dashboard/staff" element={<W roles={OPS}><StaffDashboard /></W>} />

        {/* ── Core Management ──────────────────────────────────────────────────────── */}
        <Route path="/rooms" element={<WP permission="rooms.view"><RoomsPage /></WP>} />
        <Route path="/rooms/:id" element={<WP permission="rooms.view"><RoomsPage /></WP>} />
        <Route path="/halls" element={<WP permission="halls.view"><HallsPage /></WP>} />
        <Route path="/halls/:id" element={<WP permission="halls.view"><HallsPage /></WP>} />
        <Route path="/room-types" element={<WP permission="rooms.view"><RoomTypesPage /></WP>} />
        <Route path="/hall-types" element={<WP permission="halls.view"><HallTypesPage /></WP>} />

        {/* ── Operations ───────────────────────────────────────────────── */}
        <Route path="/reservations" element={<WP permission="reservations.view"><ReservationsPage /></WP>} />
        <Route path="/reservations/:id" element={<WP permission="reservations.view"><ReservationsPage /></WP>} />
        <Route path="/reservations/:id/payment" element={<WP permission="reservations.view"><ReservationsPage /></WP>} />
        <Route path="/payments" element={<WP permission="payments.view"><PaymentsPage /></WP>} />
        <Route path="/payments/:id" element={<WP permission="payments.view"><PaymentsPage /></WP>} />

        {/* ── Staff & HR ────────────────────────────────────────────────────── */}
        <Route path="/payroll" element={<WP permission="payroll.view"><PayrollPage /></WP>} />
        <Route path="/users" element={<WP permission="users.view"><UsersPage /></WP>} />
        <Route path="/users/:id" element={<WP permission="users.view"><UsersPage /></WP>} />
        
        {/* ── PBAC Management ────────────────────────────────────────────────────── */}
        <Route path="/departments" element={<WP permission="users.view"><DepartmentsPage /></WP>} />
        <Route path="/roles" element={<WP permission="users.view"><RolesPage /></WP>} />
        <Route path="/permissions" element={<WP permission="users.managePermissions"><PermissionsPage /></WP>} />

        {/* ── Facilities ────────────────────────────────────────────────── */}
        <Route path="/maintenance" element={<WP permission="maintenance.view"><MaintenancePage /></WP>} />
        <Route path="/maintenance/:id" element={<WP permission="maintenance.view"><MaintenancePage /></WP>} />

        {/* ── System & Reports ────────────────────────────────────────────────────── */}
        <Route path="/reports" element={<WP permission="reports.view"><ReportsPage /></WP>} />
        <Route path="/audit-logs" element={<WP permission="system.auditLogs"><AuditLogsPage /></WP>} />
        <Route path="/complaints" element={<WP permission="dashboard.view"><ComplaintsPage /></WP>} />

        {/* ── Restaurant / Food ────────────────────────────────────────────────── */}
        <Route path="/restaurant" element={<WP permission="dashboard.view"><RestaurantPage /></WP>} />
        <Route path="/kitchen" element={<WP permission="dashboard.view"><KitchenDashboard /></WP>} />
        <Route path="/room-service" element={<WP permission="dashboard.view"><RoomServiceDashboard /></WP>} />

        <Route path="*" element={<NotFoundPage />} />

        </Routes>
      </React.Suspense>
    </Router>
  );
}

function DashboardRouter() {
  const { user } = useAuthStore();
  switch (user?.role) {
    case 'SUPER_ADMIN': return <SuperAdminDashboard />;
    case 'ADMIN': return <AdminDashboard />;
    case 'MANAGER': return <ManagerDashboard />;
    case 'HR': return <HRDashboard />;
    case 'ACCOUNTANT': return <AccountantDashboard />;
    case 'STAFF': return <StaffDashboard />;
    default: return <Navigate to="/login" replace />;
  }
}

export default App;
