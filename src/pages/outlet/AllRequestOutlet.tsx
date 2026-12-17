import { CardOrderComponent } from "@/components/CardOrder";
import { FilterHistoryOrder } from "@/components/FilterHistoryOrder";
import { http } from "@/helpers/axios";
import { OrderType } from "@/types";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

// Ini adalah halaman All Order dari Outlet yang login
export default function AllRequestOutlet() {
  const [orderData, setOrderData] = useState<OrderType[]>([]);
  const [filter, setFilter] = useState("requested");
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, [filter]);

  function navigateDetail(id: string) {
    navigate(`/outlet/orders/${id}`);
  }

  async function fetchData() {
    try {
      const data = await http.get("/outlet/orders", {
        params: { status: filter },
        withCredentials: true,
      });
      const dataResponse: OrderType[] = data.data;
      setOrderData(dataResponse);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="flex flex-col items-center bg-[url('data:image/svg+xml,%3csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2032%2032%27%20width=%2732%27%20height=%2732%27%20fill=%27none%27%20stroke=%27rgb(0%200%200%20/%200.2)%27%3e%3cpath%20d=%27M0%20.5H31.5V32%27/%3e%3c/svg%3e')] font-[family-name:Montserrat]">
      <div className="w-full max-w-6xl px-4 pt-4 pb-4 lg:px-5 lg:pt-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <h1 className="text-[23px] leading-tight font-extrabold lg:text-2xl">
            Order History
          </h1>
          <FilterHistoryOrder setFilter={setFilter} />
        </div>

        <div className="mt-4">
          {orderData.length > 0 ? (
            <div className="flex flex-col gap-3">
              {orderData.map((order) => (
                <CardOrderComponent
                  key={order._id}
                  compact
                  nameButton="Detail Order"
                  el={order}
                  click={() => navigateDetail(order._id)}
                />
              ))}
            </div>
          ) : (
            <div className="flex min-h-20 items-center justify-center opacity-70">
              <h1 className="font-bold">Okay, enough for today.</h1>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
