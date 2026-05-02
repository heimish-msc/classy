import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { DashboardHome } from './DashboardHome';
import { StudentList } from './StudentList';
import { ReportCreate } from './ReportCreate';
import { MarketingContent } from './MarketingContent';

export function Dashboard() {
  const [activeView, setActiveView] = useState('home');

  return (
    <div className="flex h-screen">
      <Sidebar activeView={activeView} onNavigate={setActiveView} />

      <main className="flex-1 overflow-auto">
        {activeView === 'home' && <DashboardHome />}
        {activeView === 'students' && <StudentList />}
        {activeView === 'reports' && <ReportCreate />}
        {activeView === 'marketing' && <MarketingContent />}
      </main>
    </div>
  );
}
