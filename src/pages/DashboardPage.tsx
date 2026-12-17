import TableHistoryOrder from "@/components/TableHistoryOrder";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { http } from "@/helpers/axios";
import { useAppDispatch, useAppSelector } from "@/hooks/useRedux";
import { RootState } from "@/redux/rootStore";
import { setOrders } from "@/redux/slice/ORDERS";
import { useEffect } from "react";
import { Link } from "react-router";

export default function DashboardPage() {
  const { orders } = useAppSelector((state: RootState) => state.ORDERS);
  const dispatch = useAppDispatch();
  const requested = orders?.filter(
    (item) => item.status === "requested"
  ).length;
  const completed = orders?.filter(
    (item) => item.status === "completed"
  ).length;

  useEffect(() => {
    (async function fetchData() {
      try {
        const { data } = await http.get("/orders");
        dispatch(setOrders(data));
      } catch (error) {
        console.error(error);
      }
    })();
  }, []);

  return (
    <div className="flex flex-col items-center font-[family-name:Montserrat] bg-[url('data:image/svg+xml,%3csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2032%2032%27%20width=%2732%27%20height=%2732%27%20fill=%27none%27%20stroke=%27rgb(0%200%200%20/%200.2)%27%3e%3cpath%20d=%27M0%20.5H31.5V32%27/%3e%3c/svg%3e')]">
      <div className="w-full max-w-7xl px-4 pt-4 lg:px-5 lg:pt-5">
        <h1 className="text-[23px] leading-tight font-extrabold lg:text-2xl">
          Welcome, {sessionStorage.getItem("name")}!
        </h1>
        <p className="mt-1 text-[13px] font-semibold opacity-65 lg:hidden">
          Warehouse
        </p>

        {/* Stat cards (locked Option A) */}
        <div className="my-4 grid grid-cols-2 gap-3 lg:gap-5">
          <Card className="gap-0 bg-main p-3.5 text-main-foreground lg:p-5">
            <p className="mb-1.5 text-[13px] font-extrabold">
              Requested Orders
            </p>
            <p className="text-[40px] leading-none font-black lg:text-5xl">
              {requested}
            </p>
            <p className="mt-1.5 text-[11px] font-semibold opacity-75 lg:text-sm">
              Require attention
            </p>
          </Card>
          <Card className="gap-0 bg-secondary-background p-3.5 lg:p-5">
            <p className="mb-1.5 text-[13px] font-extrabold">
              Completed Orders
            </p>
            <p className="text-[40px] leading-none font-black lg:text-5xl">
              {completed}
            </p>
            <p className="mt-1.5 text-[11px] font-semibold opacity-75 lg:text-sm">
              Delivered to outlets
            </p>
          </Card>
        </div>

        {/* Primary actions, 52px (locked Option A) */}
        <div className="grid grid-cols-2 gap-3">
          <Button asChild className="h-[52px] text-sm font-extrabold">
            <Link to="/warehouse/assign">Assign orders</Link>
          </Button>
          <Button
            asChild
            variant="neutral"
            className="h-[52px] text-sm font-extrabold"
          >
            <Link to="/warehouse/inventory">Add product</Link>
          </Button>
        </div>

        <div className="mt-5 mb-2.5 flex items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold lg:text-2xl">Recent Orders</h2>
          <Link
            to="/warehouse/orders"
            className="flex min-h-11 items-center text-[13px] font-extrabold text-blue-700 lg:min-h-0"
          >
            View all
          </Link>
        </div>
        <div className="pb-5">
          <TableHistoryOrder
            orderData={(orders || []).slice(0, 6).map((item) => item)}
          />
        </div>
      </div>
    </div>
  );
}
