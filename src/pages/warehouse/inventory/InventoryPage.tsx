import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Search, RefreshCw } from "lucide-react";
import { InventoryItem } from "@/types";
import { http } from "@/helpers/axios";
import { cn } from "@/lib/utils";
import DialogDeleteModal from "./DialogDeleteModal";
import DialogEditStock from "./DialogEditStock";
import DialogAddInventory from "./DialogAddModal";

/**
 * Stock at or below this count is shown as "Low stock".
 * Assumption from the locked Option A mockup (Abdul did not answer the
 * threshold question) — change this one constant to retune it.
 */
export const LOW_STOCK_THRESHOLD = 15;

type Metadata = {
  data: InventoryItem[];
  limit: number;
  page: number;
  totalItems: number;
  totalPages: number;
};

function StockPill({ stock }: { stock: number }) {
  const low = stock <= LOW_STOCK_THRESHOLD;
  return (
    <span
      className={cn(
        "inline-block rounded-md border-2 border-border px-2 py-1 text-[10px] font-black tracking-wide uppercase shadow-[2px_2px_0_0_var(--border)]",
        low ? "bg-red-500 text-white" : "bg-green-200 text-foreground"
      )}
    >
      {low ? "Low stock" : "In stock"}
    </span>
  );
}

export default function InventoryPage() {
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>([]);
  const [metadata, setMetadata] = useState<Metadata>({
    data: [],
    limit: 0,
    page: 0,
    totalItems: 0,
    totalPages: 0,
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [chip, setChip] = useState<string>("All");
  const limit = 10;

  const fetchInventory = async () => {
    try {
      const response = await http.get(
        `/inventory?limit=${limit}&page=${page}&search=${searchQuery}`
      );
      setMetadata(response.data);
      setInventoryItems(response.data.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, [page, limit, searchQuery]);

  function handleSearch(e: React.ChangeEvent<HTMLInputElement>) {
    setPage(1);
    setSearchQuery(e.target.value);
  }

  const categories = Array.from(
    new Set(inventoryItems.map((item) => item.category).filter(Boolean))
  );
  const chips = ["All", "Low stock", ...categories];
  // Chips filter the currently fetched page (server pagination unchanged).
  const visibleItems = inventoryItems.filter((item) => {
    if (chip === "All") return true;
    if (chip === "Low stock") return item.stock <= LOW_STOCK_THRESHOLD;
    return item.category === chip;
  });

  return (
    <div className="flex flex-col items-center font-[family-name:Montserrat] bg-[url('data:image/svg+xml,%3csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2032%2032%27%20width=%2732%27%20height=%2732%27%20fill=%27none%27%20stroke=%27rgb(0%200%200%20/%200.2)%27%3e%3cpath%20d=%27M0%20.5H31.5V32%27/%3e%3c/svg%3e')]">
      <div className="w-full max-w-7xl px-4 pt-4 lg:px-5 lg:pt-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-[23px] leading-tight font-extrabold lg:text-2xl">
              Inventory
            </h1>
            <p className="mt-1 text-[13px] font-semibold opacity-65">
              {metadata.totalItems} products
            </p>
          </div>
          <DialogAddInventory
            triggerLabel="Add product"
            triggerClassName="h-11 font-extrabold"
          />
        </div>

        {/* Sticky search (locked Option A) */}
        <div className="sticky top-[60px] z-30 -mx-4 mt-3.5 bg-[#e8eef7]/95 px-4 py-2 backdrop-blur lg:top-12 lg:mx-0 lg:bg-transparent lg:px-0 lg:backdrop-blur-none">
          <div className="flex items-center gap-2.5">
            <div className="relative flex-1">
              <Search className="absolute top-1/2 left-3 size-5 -translate-y-1/2 opacity-60" />
              <Input
                type="search"
                placeholder="Search inventory..."
                className="h-12 pl-10 text-base font-semibold shadow-shadow"
                value={searchQuery}
                onChange={handleSearch}
              />
            </div>
            <Button
              onClick={fetchInventory}
              variant="neutral"
              className="size-12 shrink-0"
              aria-label="Refresh inventory"
            >
              <RefreshCw className="size-5" />
            </Button>
          </div>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1 lg:flex-wrap">
            {chips.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => setChip(name)}
                className={cn(
                  "flex h-10 shrink-0 items-center rounded-full border-2 border-border bg-secondary-background px-3.5 text-[13px] font-extrabold whitespace-nowrap",
                  chip === name &&
                    "bg-foreground text-secondary-background shadow-[3px_3px_0_0_var(--border)]"
                )}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile product cards */}
        <div className="flex flex-col gap-3 py-3 lg:hidden">
          {visibleItems.length > 0 ? (
            visibleItems.map((item) => (
              <article
                key={item?._id}
                className="rounded-xl border-2 border-border bg-secondary-background p-3.5 shadow-shadow"
              >
                <div className="flex items-start justify-between gap-2.5">
                  <div className="min-w-0">
                    <h3 className="truncate text-[15px] font-black">
                      {item?.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold opacity-65">
                      {item?.category}
                    </p>
                    <span className="mt-2 inline-block">
                      <StockPill stock={item?.stock ?? 0} />
                    </span>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-[26px] leading-none font-black">
                      {item?.stock}
                    </p>
                    <p className="mt-1 text-[11px] font-bold opacity-60">
                      {item?.unit}
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex gap-2">
                  <DialogEditStock
                    id={item?._id}
                    triggerClassName="h-11 flex-1 font-extrabold"
                  />
                  <DialogDeleteModal
                    id={item?._id}
                    showLabel
                    triggerClassName="h-11 flex-1 bg-red-100 font-extrabold"
                  />
                </div>
              </article>
            ))
          ) : (
            <div className="rounded-xl border-2 border-border bg-secondary-background p-5 text-center font-bold shadow-shadow">
              Inventory item not found
            </div>
          )}
        </div>

        {/* Desktop table */}
        <Card className="mb-4 hidden bg-secondary-background lg:block">
          <CardContent>
            <div className="overflow-hidden rounded-xl border-2 border-border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Stock</TableHead>
                    <TableHead>Unit</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {visibleItems.length > 0 ? (
                    visibleItems.map((item) => (
                      <TableRow key={item?._id}>
                        <TableCell className="font-medium">
                          {item?.name}
                        </TableCell>
                        <TableCell>
                          <Badge>{item?.category}</Badge>
                        </TableCell>
                        <TableCell>
                          <span className="mr-2 font-black">{item?.stock}</span>
                          <StockPill stock={item?.stock ?? 0} />
                        </TableCell>
                        <TableCell>{item?.unit}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <DialogEditStock
                              id={item?._id}
                              triggerClassName="min-h-11 font-extrabold"
                            />
                            <DialogDeleteModal
                              id={item?._id}
                              triggerClassName="min-h-11 min-w-11"
                            />
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell
                        colSpan={5}
                        className="py-4 text-center text-muted-foreground"
                      >
                        Inventory item not found
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Pagination bar above bottom nav */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5">
          <p className="text-sm font-semibold opacity-70">
            Showing {visibleItems.length} items from total{" "}
            {metadata?.totalItems} items, page {metadata.page} of{" "}
            {metadata.totalPages}
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="neutral"
              className="h-11 min-w-24 font-extrabold"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              Previous
            </Button>
            <Button
              variant="neutral"
              className="h-11 min-w-24 font-extrabold"
              disabled={inventoryItems.length < limit}
              onClick={() => setPage(page + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
