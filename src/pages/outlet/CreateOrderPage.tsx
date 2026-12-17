import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { http } from "@/helpers/axios";
import { InventoryItem, OrderItem } from "@/types";
import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";

// ini adalah halaman request order dari outlet
export default function CreateOrderPage() {
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [inventories, setInventories] = useState<InventoryItem[]>([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();
  const location = useLocation();
  const summaryOrderItems = location.state;

  useEffect(() => {
    handleOrderStateBeforeSummary();
    fetchInventories();
  }, [search]);

  async function fetchInventories() {
    try {
      const data = await http.get(`/inventory?search=${search}`, {
        withCredentials: true,
      });
      const inventoryJson = data.data.products;
      setInventories(inventoryJson);
    } catch (error) {
      console.log(error);
    }
  }
  function handleOrderStateBeforeSummary() {
    if (summaryOrderItems) {
      setOrderItems(summaryOrderItems);
    }
  }

  function handleAdd(item: InventoryItem) {
    setOrderItems((prev) => {
      const exists = prev.find((i) => i._id === item._id);
      if (exists) {
        return prev.map((i) =>
          i._id === item._id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  }
  function handleQuantityChange(_id: string, qty: string) {
    setOrderItems((prev) =>
      prev.map((item) =>
        item._id === _id ? { ...item, quantity: parseInt(qty || "0") } : item
      )
    );
  }
  function handleRemove(_id: string) {
    setOrderItems((prev) => prev.filter((item) => item._id !== _id));
  }

  function totalOrder() {
    navigate("/outlet/summary-order", { state: orderItems });
  }

  return (
    <div className="flex flex-col items-center bg-[url('data:image/svg+xml,%3csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2032%2032%27%20width=%2732%27%20height=%2732%27%20fill=%27none%27%20stroke=%27rgb(0%200%200%20/%200.2)%27%3e%3cpath%20d=%27M0%20.5H31.5V32%27/%3e%3c/svg%3e')] font-[family-name:Montserrat]">
      <div className="w-full max-w-6xl px-4 pt-4 pb-28 lg:px-5 lg:pt-5 lg:pb-24">
        <h1 className="text-[23px] leading-tight font-extrabold lg:text-2xl">
          Request Order
        </h1>
        <p className="mt-1 text-[13px] font-semibold opacity-65">
          Pick items from warehouse inventory
        </p>

        {/* Sticky search (locked Option A) */}
        <div className="sticky top-[60px] z-30 -mx-4 mt-3.5 bg-[#e8eef7]/95 px-4 py-2 backdrop-blur lg:top-12 lg:mx-0 lg:bg-transparent lg:px-0 lg:backdrop-blur-none">
          <div className="relative">
            <Search
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 opacity-60"
            />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search inventories…"
              aria-label="Search inventories"
              className="h-12 bg-secondary-background pl-10 text-base font-semibold"
            />
          </div>
        </div>

        <h2 className="mt-2 mb-3 text-lg font-extrabold lg:hidden">
          Inventories
        </h2>
        {/* Product cards; no nested scroll box on mobile (Option A).
            Desktop keeps the same card list in page flow. */}
        <div className="flex flex-col gap-3">
          {inventories.map((item) => (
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
                <Button
                  onClick={() => handleAdd(item)}
                  className="h-11 shrink-0 px-4 font-extrabold"
                >
                  Add Order
                </Button>
              </div>
            </Card>
          ))}
          {inventories.length === 0 && (
            <p className="py-6 text-center font-bold opacity-70">
              No inventories found
            </p>
          )}
        </div>

        <div className="mt-6 mb-3 flex items-center justify-between">
          <h2 className="text-lg font-extrabold">Item Order</h2>
          {orderItems.length > 0 && (
            <span className="text-[13px] font-extrabold opacity-65">
              {orderItems.length} item{orderItems.length === 1 ? "" : "s"}
            </span>
          )}
        </div>

        {orderItems.length > 0 ? (
          <div className="flex flex-col gap-3">
            {orderItems.map((item) => (
              <Card key={item._id} className="gap-0 p-3.5 lg:p-5">
                <h3 className="text-[15px] leading-snug font-extrabold">
                  {item.name}
                </h3>
                <div className="mt-3 flex items-end gap-3">
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor={`qty-${item._id}`}
                      className="text-xs font-bold opacity-65"
                    >
                      Quantity ({item.unit})
                    </label>
                    <Input
                      id={`qty-${item._id}`}
                      type="number"
                      inputMode="numeric"
                      value={item.quantity}
                      min="1"
                      onChange={(e) =>
                        handleQuantityChange(item._id, e.target.value)
                      }
                      className="h-11 w-20 bg-secondary-background text-center text-base font-extrabold"
                    />
                  </div>
                  <Button
                    variant="neutral"
                    onClick={() => handleRemove(item._id)}
                    className="h-11 flex-1 font-extrabold lg:flex-none lg:px-6"
                  >
                    Remove
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <p className="py-4 text-center font-bold opacity-70">
            Your bag is empty
          </p>
        )}
      </div>

      {/* Sticky review bar above the bottom nav (locked Option A) */}
      <div className="fixed inset-x-0 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-30 bg-[#e8eef7]/95 px-4 py-2 backdrop-blur lg:bottom-4 lg:bg-transparent lg:py-0 lg:backdrop-blur-none">
        <div className="mx-auto w-full max-w-6xl">
          <Button
            onClick={totalOrder}
            disabled={orderItems.length === 0}
            className="flex h-[54px] w-full items-center justify-between px-4 text-[15px] font-black"
          >
            <span>
              {orderItems.length} item{orderItems.length === 1 ? "" : "s"} in
              bag
            </span>
            <span>Review Order →</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
