import { HashRouter, Routes, Route } from "react-router-dom";
import PublicLayout from "./components/PublicLayout";
import WorkspaceLayout from "./components/WorkspaceLayout";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import EducationPage from "./pages/EducationPage";
import VerifyPage from "./pages/VerifyPage";
import ScannerPage from "./pages/ScannerPage";
import ReportPage from "./pages/ReportPage";
import SAArticlesPage from "./pages/SAArticlesPage";
import MembershipPage from "./pages/MembershipPage";
import CareersPage from "./pages/CareersPage";
import ContactPage from "./pages/ContactPage";
import TransparencyPage from "./pages/TransparencyPage";
import VerifyInspectorPage from "./pages/VerifyInspectorPage";
import PrivacyPage from "./pages/PrivacyPage";
import TermsPage from "./pages/TermsPage";
import WorkspacePage from "./pages/WorkspacePage";
import DashboardPage from "./pages/DashboardPage";
import TasksPage from "./pages/TasksPage";
import TicketsPage from "./pages/TicketsPage";
import ProjectsPage from "./pages/ProjectsPage";
import CalendarPage from "./pages/CalendarPage";
import ApprovalsPage from "./pages/ApprovalsPage";
import TeamPage from "./pages/TeamPage";
import DepartmentsPage from "./pages/DepartmentsPage";
import AttendancePage from "./pages/AttendancePage";
import LeavesPage from "./pages/LeavesPage";
import TimesheetsPage from "./pages/TimesheetsPage";
import PerformancePage from "./pages/PerformancePage";
import FinancePage from "./pages/FinancePage";
import ProcurementPage from "./pages/ProcurementPage";
import InventoryPage from "./pages/InventoryPage";
import AssetsPage from "./pages/AssetsPage";
import ReportsPage from "./pages/ReportsPage";
import FilesPage from "./pages/FilesPage";
import KnowledgePage from "./pages/KnowledgePage";
import BIPage from "./pages/BIPage";
import ActivityPage from "./pages/ActivityPage";
import NotificationsPage from "./pages/NotificationsPage";
import SettingsPage from "./pages/SettingsPage";
import AnnouncementsPage from "./pages/AnnouncementsPage";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <HashRouter>
      <Routes>
        {/* Public Website Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/education" element={<EducationPage />} />
          <Route path="/verify" element={<VerifyPage />} />
          <Route path="/scan" element={<ScannerPage />} />
          <Route path="/report" element={<ReportPage />} />
          <Route path="/sa-articles" element={<SAArticlesPage />} />
          <Route path="/membership" element={<MembershipPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/transparency" element={<TransparencyPage />} />
          <Route path="/verify-inspector" element={<VerifyInspectorPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
        </Route>

        {/* Workspace Routes */}
        <Route element={<WorkspaceLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/workspace/tasks" element={<TasksPage />} />
          <Route path="/workspace/tickets" element={<TicketsPage />} />
          <Route path="/workspace/projects" element={<ProjectsPage />} />
          <Route path="/workspace/calendar" element={<CalendarPage />} />
          <Route path="/workspace/approvals" element={<ApprovalsPage />} />
          <Route path="/workspace/team" element={<TeamPage />} />
          <Route path="/workspace/departments" element={<DepartmentsPage />} />
          <Route path="/workspace/attendance" element={<AttendancePage />} />
          <Route path="/workspace/leaves" element={<LeavesPage />} />
          <Route path="/workspace/timesheets" element={<TimesheetsPage />} />
          <Route path="/workspace/performance" element={<PerformancePage />} />
          <Route path="/workspace/finance" element={<FinancePage />} />
          <Route path="/workspace/procurement" element={<ProcurementPage />} />
          <Route path="/workspace/inventory" element={<InventoryPage />} />
          <Route path="/workspace/assets" element={<AssetsPage />} />
          <Route path="/workspace/reports" element={<ReportsPage />} />
          <Route path="/workspace/analytics" element={<ReportsPage />} />
          <Route path="/workspace/bi" element={<BIPage />} />
          <Route path="/workspace/files" element={<FilesPage />} />
          <Route path="/workspace/knowledge" element={<KnowledgePage />} />
          <Route path="/workspace/activity" element={<ActivityPage />} />
          <Route path="/workspace/audit" element={<ActivityPage />} />
          <Route path="/workspace/notifications" element={<NotificationsPage />} />
          <Route path="/workspace/settings" element={<SettingsPage />} />
          <Route path="/workspace/announcements" element={<AnnouncementsPage />} />
        </Route>

        {/* Standalone */}
        <Route path="/workspace" element={<WorkspacePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </HashRouter>
  );
}
