import { isAdminAuthenticated } from '@/lib/auth';
import { isDemoMode } from '@/lib/data';
import AdminDashboard from '@/components/AdminDashboard';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Newsroom Admin',
  description: 'Jahedul Islam Hridoy Tribune content management dashboard.',
};

export default function AdminPage() {
  const authenticated = isAdminAuthenticated();
  const demoMode = isDemoMode();

  return (
    <AdminDashboard
      initialAuthenticated={authenticated}
      initialDemoMode={demoMode}
    />
  );
}
