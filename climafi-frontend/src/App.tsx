import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import DashboardPage from "./pages/DashboardPage";
import AssessmentPage from "./pages/AssessmentPage";
import WorkspacePage from "./pages/WorkspacePage";
import SMEDetailPage from "./pages/SMEDetailPage";
import { AssessmentProvider } from "./features/assessment/AssessmentContext";

export default function App() {
  return (
    <BrowserRouter>
      <AssessmentProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/portfolio" element={<WorkspacePage section="portfolio" />} />
          <Route path="/portfolio/:id" element={<SMEDetailPage />} />
          <Route path="/solutions" element={<WorkspacePage section="solutions" />} />
          <Route path="/simulation" element={<WorkspacePage section="simulation" />} />
          <Route path="/financing-reports" element={<WorkspacePage section="financing" />} />
          <Route path="/project-tracking" element={<WorkspacePage section="tracking" />} />
          <Route path="/monitoring-reports" element={<WorkspacePage section="monitoring" />} />
          <Route path="/assessments/new" element={<AssessmentPage />} />
          <Route path="/assessments/:id" element={<AssessmentPage />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AssessmentProvider>
    </BrowserRouter>
  );
}
