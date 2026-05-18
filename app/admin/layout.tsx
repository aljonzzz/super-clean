import Sidebar from "./sidebar/Sidebar";
import DashboardHeader from "./sidebar/DashboardHeader";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-screen flex flex-col md:flex-row bg-base-sec text-main">

      {/* SIDEBAR */}
      <Sidebar adminName="Aljon" />

      {/* RIGHT SIDE */}
      <div className="flex-1 flex flex-col min-w-0 h-screen">

        {/* HEADER (fixed area, NOT scrolling) */}
        <div className="shrink-0">
          <DashboardHeader />
        </div>

        {/* SCROLLABLE CONTENT ONLY */}
        <div className="flex-1 overflow-y-auto">
          {children}
        </div>

      </div>
    </div>
  );
}