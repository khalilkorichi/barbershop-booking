import React, { Suspense, lazy } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/shared/ProtectedRoute';
import AdminLayout from './components/admin/AdminLayout';

const LandingPage = lazy(() => import('./pages/LandingPage'));
const ConfirmationPage = lazy(() => import('./pages/ConfirmationPage'));
const LoginPage = lazy(() => import('./pages/admin/LoginPage'));
const DashboardPage = lazy(() => import('./pages/admin/DashboardPage'));
const AppointmentsPage = lazy(() => import('./pages/admin/AppointmentsPage'));
const ClientsPage = lazy(() => import('./pages/admin/ClientsPage'));
const WaitlistPage = lazy(() => import('./pages/admin/WaitlistPage'));
const FinancePage = lazy(() => import('./pages/admin/FinancePage'));
const AnalyticsPage = lazy(() => import('./pages/admin/AnalyticsPage'));
const SettingsPage = lazy(() => import('./pages/admin/SettingsPage'));

const Loading = () => (
  <div className="min-h-screen flex items-center justify-center bg-slate-900">
    <div className="w-10 h-10 border-4 border-amber-400 border-t-transparent rounded-full animate-spin" />
  </div>
);

const withSuspense = (Component) => (
  <Suspense fallback={<Loading />}>
    <Component />
  </Suspense>
);

const AdminRoute = ({ children }) => (
  <ProtectedRoute>{children}</ProtectedRoute>
);

const router = createBrowserRouter([
  { path: '/', element: withSuspense(LandingPage) },
  { path: '/confirmation', element: withSuspense(ConfirmationPage) },
  { path: '/admin/login', element: withSuspense(LoginPage) },
  { 
    path: '/admin', 
    element: <AdminRoute><AdminLayout /></AdminRoute>,
    children: [
      { index: true, element: <Navigate to="/admin/dashboard" replace /> },
      { path: 'dashboard', element: withSuspense(DashboardPage) },
      { path: 'appointments', element: withSuspense(AppointmentsPage) },
      { path: 'clients', element: withSuspense(ClientsPage) },
      { path: 'waitlist', element: withSuspense(WaitlistPage) },
      { path: 'finance', element: withSuspense(FinancePage) },
      { path: 'analytics', element: withSuspense(AnalyticsPage) },
      { path: 'settings', element: withSuspense(SettingsPage) },
    ]
  },
]);

export default router;
