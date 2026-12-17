import { CardOrderComponent } from "@/components/CardOrder";
import { FilterLandingOutlet } from "@/components/FilterLandingOutlet";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { http } from "@/helpers/axios";
import { OrderType } from "@/types";
import { ClipboardPlus } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";

export default function LandingPageOutlet() {
  const [orderData, setOrderData] = useState<OrderType[]>([]);
  const [filter, setFilter] = useState("requested");
  const [counts, setCounts] = useState({ requested: 0, delivery: 0 });
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, [filter]);

  async function fetchData() {
    try {
      // Stat counts (locked Option A): existing endpoint for both
      // statuses, no backend change. List shows the selected status.
      const [requested, delivery] = await Promise.all([
        http.get("/outlet/orders?status=requested", {
          withCredentials: true,
        }),
        http.get("/outlet/orders?status=delivery", {
          withCredentials: true,
        }),
      ]);
      const requestedData: OrderType[] = requested.data;
      const deliveryData: OrderType[] = delivery.data;
      setCounts({
        requested: requestedData.length,
        delivery: deliveryData.length,
      });
      setOrderData(filter === "delivery" ? deliveryData : requestedData);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="flex flex-col items-center bg-[url('data:image/svg+xml,%3csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2032%2032%27%20width=%2732%27%20height=%2732%27%20fill=%27none%27%20stroke=%27rgb(0%200%200%20/%200.2)%27%3e%3cpath%20d=%27M0%20.5H31.5V32%27/%3e%3c/svg%3e')] font-[family-name:Montserrat]">
      <div className="w-full max-w-6xl px-4 pt-4 lg:px-5 lg:pt-5">
        <h1 className="text-[23px] leading-tight font-extrabold lg:text-2xl">
          Welcome, {sessionStorage.getItem("name")}!
        </h1>
        <p className="mt-1 text-[13px] font-semibold opacity-65">
          Outlet · Let's get some things done today!
        </p>

        {/* Stat cards (locked Option A) */}
        <div className="my-4 grid grid-cols-2 gap-3 lg:gap-5">
          <Card className="gap-0 bg-main p-3.5 text-main-foreground lg:p-5">
            <p className="mb-1.5 text-[13px] font-extrabold">Requested</p>
            <p className="text-[40px] leading-none font-black lg:text-5xl">
              {counts.requested}
            </p>
            <p className="mt-1.5 text-[11px] font-semibold opacity-75 lg:text-sm">
              Waiting for warehouse
            </p>
          </Card>
          <Card className="gap-0 bg-orange-400 p-3.5 text-white lg:p-5">
            <p className="mb-1.5 text-[13px] font-extrabold">In Delivery</p>
            <p className="text-[40px] leading-none font-black lg:text-5xl">
              {counts.delivery}
            </p>
            <p className="mt-1.5 text-[11px] font-semibold opacity-85 lg:text-sm">
              Check items on arrival
            </p>
          </Card>
        </div>

        {/* Primary actions, 52px (locked Option A) */}
        <div className="grid grid-cols-2 gap-3">
          <Button asChild className="h-[52px] text-sm font-extrabold">
            <Link to="/outlet/request">
              <ClipboardPlus aria-hidden />
              Create Order
            </Link>
          </Button>
          <Button
            asChild
            variant="neutral"
            className="h-[52px] text-sm font-extrabold"
          >
            <Link to="/outlet/orders">All Orders</Link>
          </Button>
        </div>

        <div className="mt-5 mb-3 flex items-center justify-between">
          <h2 className="text-lg font-extrabold">My Orders</h2>
          <Link
            to="/outlet/orders"
            className="text-[13px] font-extrabold text-blue-700"
          >
            View all
          </Link>
        </div>
        <FilterLandingOutlet value={filter} setFilter={setFilter} />

        <div className="mt-3 pb-4">
          {orderData.length > 0 ? (
            <div className="flex flex-col gap-3">
              {orderData.map((el) => (
                <CardOrderComponent
                  key={el._id}
                  compact
                  click={
                    filter !== "delivery"
                      ? () => navigate(`/outlet/orders/${el._id}`)
                      : () => navigate(`/outlet/verify/${el._id}`)
                  }
                  nameButton={
                    filter !== "delivery" ? "Order Detail" : "Check Order Item"
                  }
                  el={el}
                />
              ))}
            </div>
          ) : (
            <div className="flex min-h-20 items-center justify-center opacity-70">
              <h1 className="font-bold">Okay, enough for today</h1>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
