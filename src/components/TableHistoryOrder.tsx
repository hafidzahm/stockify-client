import { useNavigate } from "react-router";
import { Button } from "./ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { OrderStatus, OrderType } from "@/types";
import { BadgeStatusColor } from "./BadgeStatusColor";

/**
 * Order history list: neobrutalism cards on mobile (locked Option A),
 * the original table returns at lg.
 */
export default function TableHistoryOrder({
  orderData,
}: {
  orderData: OrderType[];
}) {
  const navigate = useNavigate();

  function navigateDetailOrder(id: string) {
    navigate(`/warehouse/orders/${id}`);
  }

  if (!orderData || orderData.length === 0) {
    return (
      <div className="rounded-xl border-2 border-border bg-secondary-background p-5 text-center font-[family-name:Montserrat] font-bold shadow-shadow">
        No orders
      </div>
    );
  }

  return (
    <>
      {/* Mobile card list */}
      <div className="flex flex-col gap-3 font-[family-name:Montserrat] lg:hidden">
        {orderData.map((invoice) => (
          <article
            key={invoice?._id}
            className="rounded-xl border-2 border-border bg-secondary-background p-3.5 shadow-shadow"
          >
            <div className="flex items-start justify-between gap-2.5">
              <div className="min-w-0">
                <h3 className="truncate text-[15px] font-black">
                  {invoice?.orderId}
                </h3>
                <p className="mt-0.5 truncate text-xs font-semibold opacity-65">
                  {invoice?.outlet?.name} · {invoice?.items?.length} items
                  {invoice?.driver?.name
                    ? ` · ${invoice.driver.name}`
                    : ""}
                </p>
              </div>
              <BadgeStatusColor status={invoice.status as OrderStatus} />
            </div>
            <Button
              variant="neutral"
              className="mt-3 h-11 w-full font-extrabold"
              onClick={() => navigateDetailOrder(invoice._id)}
            >
              View
            </Button>
          </article>
        ))}
      </div>

      {/* Desktop table */}
      <div className="hidden overflow-hidden rounded-xl border-2 border-border bg-secondary-background shadow-shadow lg:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Outlet</TableHead>
              <TableHead>Items</TableHead>
              <TableHead>Driver</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orderData.map((invoice) => (
              <TableRow key={invoice?._id}>
                <TableCell className="font-base">{invoice?.orderId}</TableCell>
                <TableCell>{invoice?.outlet?.name}</TableCell>
                <TableCell>{invoice?.items?.length}</TableCell>
                <TableCell>{invoice?.driver?.name}</TableCell>
                <TableCell>
                  <BadgeStatusColor status={invoice.status as OrderStatus} />
                </TableCell>
                <TableCell>
                  <Button
                    variant="neutral"
                    className="min-h-11"
                    onClick={() => navigateDetailOrder(invoice._id)}
                  >
                    View
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  );
}
