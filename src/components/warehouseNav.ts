import {
  Ambulance,
  Boxes,
  Car,
  LayoutDashboard,
  ScrollText,
  Store,
  UserPlus,
} from "lucide-react";
import type { NavType } from "@/types";

/** Warehouse destinations, shared by the desktop sidebar and the
 *  mobile bottom navigation (Option A) so they cannot drift apart. */
export const warehouseNavMain: NavType[] = [
  {
    title: "Dashboard",
    url: "/warehouse/dashboard",
    icon: LayoutDashboard,
    isActive: true,
  },
  {
    title: "Drivers",
    url: "/warehouse/drivers",
    icon: Car,
    isActive: true,
  },
  {
    title: "Outlets",
    url: "/warehouse/outlets",
    icon: Store,
    isActive: true,
  },
  {
    title: "Orders",
    url: "/warehouse/orders",
    icon: ScrollText,
    isActive: true,
  },
  {
    title: "Inventory",
    url: "/warehouse/inventory",
    icon: Boxes,
    isActive: true,
  },
  {
    title: "Assign Order",
    url: "/warehouse/assign",
    icon: Ambulance,
    isActive: true,
  },
  {
    title: "User",
    url: "/warehouse/register",
    icon: UserPlus,
    isActive: true,
  },
];

/** Primary thumb-reach destinations in the mobile bottom nav. */
export const warehouseMobilePrimaryNav: (NavType & { label: string })[] = [
  { ...warehouseNavMain[0], label: "Home" },
  { ...warehouseNavMain[4], label: "Inventory" },
  { ...warehouseNavMain[3], label: "Orders" },
];

/** Lower-frequency destinations, under the mobile "More" sheet. */
export const warehouseMobileMoreNav: NavType[] = [
  warehouseNavMain[5], // Assign Order
  warehouseNavMain[1], // Drivers
  warehouseNavMain[2], // Outlets
  warehouseNavMain[6], // User / Register
];
