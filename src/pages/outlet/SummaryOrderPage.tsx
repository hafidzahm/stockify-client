import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { http } from "@/helpers/axios";
import { OrderItem } from "@/types";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import { toast } from "sonner";

export default function SummaryOrderPage() {
  const location = useLocation();
  const orderItems: OrderItem[] = location.state;
  const navigate = useNavigate();
  useEffect(() => {
    console.log(orderItems, "<--- summaryPage");
  }, []);

  type RequestType = {
    _id: string;
    name: string;
    stock: number;
    unit: string;
    category: string;
    createdAt: string;
    updatedAt: string;
    quantity: number;
  };
  async function submitOrder() {
    try {
      const totalOrder: RequestType[] = location.state;
      console.log(totalOrder, "submitOrderClicked");
      const orders = totalOrder.map((el) => {
        if (el.quantity > el.stock) {
          throw new Error(
            `Sorry, we cannot request more items than the available stock!`
          );
        }
        console.log(el, "<----persiapan buat validasi disini");

        return { productId: el._id, quantity: el.quantity };
      });
      console.log(orders);

      const items = orders;

      const data = await http({
        method: "POST",
        data: { items },
        withCredentials: true,
        url: "/orders",
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(data);
      navigate("/outlet/orders");
    } catch (error) {
      toast.error((error as Error).message);
      console.log(error);
    }
  }

  function backEditOrder() {
    navigate("/outlet/request", { state: orderItems });
  }
  return (
    <div className="flex flex-col items-center bg-[url('data:image/svg+xml,%3csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2032%2032%27%20width=%2732%27%20height=%2732%27%20fill=%27none%27%20stroke=%27rgb(0%200%200%20/%200.2)%27%3e%3cpath%20d=%27M0%20.5H31.5V32%27/%3e%3c/svg%3e')] font-[family-name:Montserrat]">
      <div className="w-full max-w-6xl px-4 pt-4 pb-28 lg:px-5 lg:pt-5 lg:pb-24">
        <h1 className="text-[23px] leading-tight font-extrabold lg:text-2xl">
          Order Summary
        </h1>
        <p className="mt-1 text-[13px] font-semibold opacity-65">
          Lets review your request before submitting.
        </p>

        <div className="mt-4 flex flex-col gap-3">
          {orderItems.length > 0 ? (
            orderItems.map((item) => (
              <Card key={item._id} className="gap-0 p-3.5 lg:p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-[15px] leading-snug font-extrabold">
                      {item.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold opacity-65">
                      {item.category} • In stock: {item.stock} {item.unit}
                    </p>
                  </div>
                  <p className="shrink-0">
                    <span className="text-2xl font-black">{item.quantity}</span>{" "}
                    <span className="text-sm font-bold">{item.unit}</span>
                  </p>
                </div>
              </Card>
            ))
          ) : (
            <p className="py-4 text-center font-bold opacity-70">
              Oops, your bag is still empty
            </p>
          )}
        </div>
      </div>

      {/* Sticky Back / Submit bar above the bottom nav (Option A) */}
      <div className="fixed inset-x-0 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-30 bg-[#e8eef7]/95 px-4 py-2 backdrop-blur lg:bottom-4 lg:bg-transparent lg:py-0 lg:backdrop-blur-none">
        <div className="mx-auto flex w-full max-w-6xl gap-3">
          <Button
            onClick={backEditOrder}
            variant="neutral"
            className="h-[54px] flex-1 text-[15px] font-black"
          >
            Back
          </Button>
          <Button
            onClick={submitOrder}
            disabled={orderItems.length === 0}
            className="h-[54px] flex-[2] text-[15px] font-black"
          >
            Submit Order
          </Button>
        </div>
      </div>
    </div>
  );
}
