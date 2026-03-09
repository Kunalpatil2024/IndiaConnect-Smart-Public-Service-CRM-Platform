import Sidebar from './components/sidebar';
import Header from './components/header';
import DashboardCards from './components/dashboard-cards';
import ComplaintsTable from './components/complaints-table';
import AnalyticsSection from './components/analytics-section';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />
      <div className="lg:ml-64">
        <Header />
        <main className="p-4 lg:p-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900">Dashboard Overview</h2>
            <p className="text-slate-500 mt-1">Monitor and manage citizen complaints in real-time</p>
          </div>
          <section className="mb-8">
            <DashboardCards />
          </section>
          <section id="analytics" className="mb-8">
            <AnalyticsSection />
          </section>
          <section id="complaints">
            <ComplaintsTable />
          </section>
        </main>
      </div>
    </div>
  );
}
