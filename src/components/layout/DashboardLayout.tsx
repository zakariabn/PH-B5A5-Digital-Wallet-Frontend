import { Outlet } from "react-router";
import { SidebarProvider, SidebarTrigger } from "../ui/sidebar";
import { DashboardSideNav } from "./dashboardSideNavBar/DashboardSideNav";

export default function DashboardLayout() {
  // const { toggleSidebar } = useSidebar();

  return (
    <SidebarProvider>
      <div className='flex w-screen'>
        <div>
          <DashboardSideNav />
        </div>

        <div className='grow'>
          <SidebarTrigger className='absolute top-0 lef-0 bg-secondary text-primary' />

          <div className=''>
            <Outlet />
          </div>
        </div>
      </div>
    </SidebarProvider>
  );
}
