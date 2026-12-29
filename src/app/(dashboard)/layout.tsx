import DashboardFrame from './DashboardFrame';
import SessionWatcher from '@/components/SessionWatcher';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SessionWatcher />
      <AppRouterCacheProvider options={{ key: 'css' }}>
        <DashboardFrame>{children}</DashboardFrame>
      </AppRouterCacheProvider>
    </>
  );
}