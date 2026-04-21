import { Outlet } from "react-router-dom";
import { Sidebar } from "@/components/layout/Sidebar";

export function AppLayout() {
  return (
    <div className="flex min-h-screen bg-white">
      <Sidebar />
      <main className="min-h-screen flex-1 overflow-auto bg-[#F9FAFB]">
        <Outlet />
      </main>
    </div>
  );
}
