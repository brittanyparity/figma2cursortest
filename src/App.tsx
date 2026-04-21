import { Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { Collaborators } from "@/pages/Collaborators";
import { Dashboard } from "@/pages/Dashboard";
import { DealDetail } from "@/pages/DealDetail";
import { DealPipeline } from "@/pages/DealPipeline";
import { Payments } from "@/pages/Payments";
import { Settings } from "@/pages/Settings";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="deals" element={<DealPipeline />} />
        <Route path="deals/:id" element={<DealDetail />} />
        <Route path="collaborators" element={<Collaborators />} />
        <Route path="payments" element={<Payments />} />
        <Route path="settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
