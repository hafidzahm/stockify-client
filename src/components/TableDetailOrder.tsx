import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ItemOrder } from "@/types";
import { Checkbox } from "./ui/checkbox";
import { formatDate } from "@/lib/utils";

/** Order items: cards on mobile, original table at lg. */
export default function TableDetailOrder({ data }: { data: ItemOrder[] }) {
  return (
    <>
      <div className="flex flex-col gap-3 lg:hidden">
        {data.map((el) => (
          <article
            key={el._id}
            className="rounded-xl border-2 border-border bg-background p-3.5 shadow-shadow"
          >
            <div className="flex items-start justify-between gap-2.5">
              <h3 className="min-w-0 text-[15px] font-black">{el.name}</h3>
              <p className="shrink-0 text-right">
                <span className="text-[22px] leading-none font-black">
                  {el.quantity}
                </span>{" "}
                <span className="text-[11px] font-bold opacity-60">
                  {el.unit}
                </span>
              </p>
            </div>
            <div className="mt-3 grid grid-cols-1 gap-2 text-sm font-semibold sm:grid-cols-2">
              <label className="flex min-h-11 items-center gap-2">
                <Checkbox checked={el.checkedByDriver ? true : false} />
                Driver check
                {el.driverCheckTime
                  ? ` · ${formatDate(el.driverCheckTime)}`
                  : ""}
              </label>
              <label className="flex min-h-11 items-center gap-2">
                <Checkbox checked={el.checkedByOutlet ? true : false} />
                Outlet check
                {el.outletCheckTime
                  ? ` · ${formatDate(el.outletCheckTime)}`
                  : ""}
              </label>
            </div>
          </article>
        ))}
      </div>

      <div className="hidden lg:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product Name</TableHead>
              <TableHead>Qty</TableHead>
              <TableHead>Unit</TableHead>
              <TableHead>Driver Check Status</TableHead>
              <TableHead>Outlet Check Status</TableHead>
              <TableHead>Driver Check Time</TableHead>
              <TableHead>Outlet Check Time</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((el) => (
              <TableRow key={el._id}>
                <TableCell className="font-base">{el.name}</TableCell>
                <TableCell>{el.quantity}</TableCell>
                <TableCell>{el.unit}</TableCell>
                <TableCell>
                  <Checkbox checked={el.checkedByDriver ? true : false} />
                </TableCell>
                <TableCell>
                  <Checkbox checked={el.checkedByOutlet ? true : false} />
                </TableCell>
                <TableCell>
                  {el.driverCheckTime ? formatDate(el.driverCheckTime) : "-"}
                </TableCell>
                <TableCell>
                  {el.outletCheckTime ? formatDate(el.outletCheckTime) : "-"}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  );
}
