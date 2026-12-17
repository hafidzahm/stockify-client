import { useState } from "react";
import { Ellipsis, LogOut } from "lucide-react";
import { NavLink, useLocation, useNavigate } from "react-router";
import { toast } from "sonner";
import { http } from "@/helpers/axios";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  warehouseMobileMoreNav,
  warehouseMobilePrimaryNav,
} from "@/components/warehouseNav";

/**
 * Warehouse mobile bottom navigation (locked Option A mockup).
 * Neobrutalism components: white bar, black 2px top border, active item is
 * a blue (--main) pill with 2px black border and 3px hard shadow.
 * Rendered only below lg; the desktop sidebar returns at lg.
 */
export default function MobileBottomNav() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [moreOpen, setMoreOpen] = useState(false);

  const moreActive = warehouseMobileMoreNav.some((item) =>
    pathname.startsWith(item.url)
  );

  async function handleLogout() {
    const { data } = await http.get("/logout");
    sessionStorage.clear();
    toast.success(data.message);
    setMoreOpen(false);
    navigate("/login");
  }

  const itemClass = (active: boolean) =>
    cn(
      "flex min-h-14 min-w-0 flex-col items-center justify-center gap-0.5 rounded-[10px] px-1 text-[11px] font-extrabold text-foreground",
      active &&
        "border-2 border-border bg-main text-main-foreground shadow-[3px_3px_0_0_var(--border)]"
    );

  return (
    <>
      <nav
        aria-label="Warehouse"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 gap-1 border-t-2 border-border bg-secondary-background px-1 pt-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom))] font-[family-name:Montserrat] lg:hidden"
      >
        {warehouseMobilePrimaryNav.map((item) => {
          const active =
            item.url === "/warehouse/orders"
              ? pathname.startsWith("/warehouse/orders")
              : pathname === item.url;
          const Icon = item.icon;
          return (
            <NavLink key={item.url} to={item.url} className={itemClass(active)}>
              <Icon className="size-[22px]" aria-hidden />
              <span className="truncate">{item.label}</span>
            </NavLink>
          );
        })}
        <button
          type="button"
          onClick={() => setMoreOpen(true)}
          className={itemClass(moreActive)}
          aria-haspopup="dialog"
          aria-expanded={moreOpen}
        >
          <Ellipsis className="size-[22px]" aria-hidden />
          <span>More</span>
        </button>
      </nav>

      <Sheet open={moreOpen} onOpenChange={setMoreOpen}>
        <SheetContent
          side="bottom"
          className="rounded-t-2xl border-t-2 border-border bg-secondary-background pb-[calc(1rem+env(safe-area-inset-bottom))] font-[family-name:Montserrat] lg:hidden"
        >
          <SheetHeader>
            <SheetTitle className="text-left text-lg font-extrabold">
              More
            </SheetTitle>
          </SheetHeader>
          <div className="flex flex-col gap-2 px-4">
            {warehouseMobileMoreNav.map((item) => {
              const active = pathname.startsWith(item.url);
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.url}
                  to={item.url}
                  onClick={() => setMoreOpen(false)}
                  className={cn(
                    "flex min-h-[52px] items-center gap-3 rounded-[10px] px-3 text-[15px] font-extrabold text-foreground",
                    active &&
                      "border-2 border-border bg-main text-main-foreground shadow-[3px_3px_0_0_var(--border)]"
                  )}
                >
                  <Icon className="size-[22px]" aria-hidden />
                  {item.title}
                </NavLink>
              );
            })}
            <button
              type="button"
              onClick={handleLogout}
              className="flex min-h-[52px] items-center gap-3 rounded-[10px] px-3 text-left text-[15px] font-extrabold text-foreground"
            >
              <LogOut className="size-[22px]" aria-hidden />
              Logout
            </button>
            <p className="px-3 pt-1 text-xs font-semibold opacity-60">
              {sessionStorage.getItem("name")} ·{" "}
              {sessionStorage.getItem("role")}
            </p>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
