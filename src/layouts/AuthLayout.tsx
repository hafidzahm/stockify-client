import { Navigate, Outlet } from "react-router";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/Sidebar";
import MobileBottomNav from "@/components/MobileBottomNav";
import {
  warehouseMobileMoreNav,
  warehouseMobilePrimaryNav,
} from "@/components/warehouseNav";
import {
  outletMobileMoreNav,
  outletMobilePrimaryNav,
} from "@/components/outletNav";
import { cn } from "@/lib/utils";

export default function AuthLayout() {
  const role = sessionStorage.getItem("role");

  if (!role) {
    return <Navigate to={"/login"} />;
  }

  const isWarehouse = role === "warehouse";
  const isOutlet = role === "outlet";
  // Warehouse + outlet use the mobile bottom nav (Option A); driver keeps
  // the drawer shell. Desktop sidebar returns at lg for both.
  const hasMobileNav = isWarehouse || isOutlet;
  const initial = (sessionStorage.getItem("name") || "S")
    .trim()
    .charAt(0)
    .toUpperCase();

  return (
    <div className="flex flex-col bg-gray-200 min-h-dvh w-full">
      <SidebarProvider>
        {/* sidebar: mobile bottom nav roles, sidebar returns at lg */}
        <div className={cn(hasMobileNav && "hidden lg:contents")}>
          <AppSidebar />
        </div>
        <SidebarInset className="min-w-0">
          {hasMobileNav ? (
            <>
              {/* Mobile app bar (locked Option A mockup) */}
              <header className="sticky top-0 z-40 flex h-[60px] w-full shrink-0 items-center gap-2.5 border-b-2 border-border bg-secondary-background px-4 font-[family-name:Montserrat] lg:hidden">
                <span className="grid size-[34px] shrink-0 place-items-center rounded-lg border-2 border-border bg-main font-black text-main-foreground shadow-[3px_3px_0_0_var(--border)]">
                  S
                </span>
                <span className="text-[19px] font-extrabold tracking-wide">
                  Stockify
                </span>
                <span className="flex-1" />
                <span
                  aria-hidden
                  className="grid size-9 shrink-0 place-items-center rounded-full border-2 border-border bg-blue-200 text-[13px] font-extrabold"
                >
                  {initial}
                </span>
              </header>
              {/* Desktop header with sidebar trigger */}
              <header className="sticky top-0 z-50 hidden w-full shrink-0 items-center gap-2 bg-white p-3 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12 lg:flex">
                <SidebarTrigger />
              </header>
            </>
          ) : (
            <header className="sticky bg-white top-0 z-50 p-3 w-full shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
              <SidebarTrigger />
            </header>
          )}

          {/* page: bottom padding clears the mobile bottom nav */}
          <div className={cn("min-w-0", hasMobileNav && "pb-24 lg:pb-0")}>
            <Outlet />
          </div>
        </SidebarInset>
      </SidebarProvider>
      {isWarehouse && (
        <MobileBottomNav
          primaryNav={warehouseMobilePrimaryNav}
          moreNav={warehouseMobileMoreNav}
          ariaLabel="Warehouse"
        />
      )}
      {isOutlet && (
        <MobileBottomNav
          primaryNav={outletMobilePrimaryNav}
          moreNav={outletMobileMoreNav}
          ariaLabel="Outlet"
        />
      )}
    </div>
  );
}
