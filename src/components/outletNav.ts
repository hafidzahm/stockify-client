import { ClipboardPlus, House, ScrollText } from "lucide-react";
import type { NavType } from "@/types";

/** Outlet destinations, shared by the desktop sidebar and the
 *  mobile bottom navigation (Option A) so they cannot drift apart. */
export const outletNavMain: NavType[] = [
  {
    title: "Home",
    url: "/outlet/home",
    icon: House,
    isActive: true,
  },
  {
    title: "Create Order",
    url: "/outlet/request",
    icon: ClipboardPlus,
    isActive: true,
  },
  {
    title: "Orders History",
    url: "/outlet/orders",
    icon: ScrollText,
    isActive: true,
  },
];

/** Primary thumb-reach destinations in the mobile bottom nav.
 *  All three outlet destinations are high-frequency, so all are primary;
 *  the 4th slot is More (name/role + Logout). */
export const outletMobilePrimaryNav: (NavType & { label: string })[] = [
  { ...outletNavMain[0], label: "Home" },
  { ...outletNavMain[1], label: "Create" },
  { ...outletNavMain[2], label: "Orders" },
];

/** Outlet has no low-frequency pages; More holds name/role + Logout only. */
export const outletMobileMoreNav: NavType[] = [];
