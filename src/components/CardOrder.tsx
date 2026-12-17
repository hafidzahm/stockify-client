import { OrderStatus, OrderType } from "@/types";
import { BadgeStatusColor } from "./BadgeStatusColor";
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Button } from "./ui/button";
import { formatDate } from "@/lib/utils";
import { CheckCircle2 } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

type CardOrder = {
  el: OrderType;
  nameButton: string;
  click?: React.MouseEventHandler<HTMLButtonElement>;
  /** Mobile-first compact variant (outlet Option A): item-summary line
   *  below lg, embedded table returns at lg. Opt-in so driver cards
   *  keep today's layout unchanged. */
  compact?: boolean;
};

export const CardOrderComponent: React.FC<CardOrder> = ({
  el,
  nameButton,
  click,
  compact = false,
}) => {
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-row w-full justify-between items-center">
          <h1>{el?.orderId}</h1>
          <BadgeStatusColor status={el?.status as OrderStatus} />
        </div>
      </CardHeader>
      <CardContent>
        {compact ? (
          <p className="text-xs font-semibold opacity-65">
            {el?.outlet?.name} · {formatDate(el?.createdAt)}
          </p>
        ) : (
          <div className="flex flex-row justify-between items-center">
            <div className="flex-2">
              <h1 className="text-lg font-bold">Outlet</h1>
              <h1>{el?.outlet?.name}</h1>
            </div>
            <div className="flex-1">
              <h1 className="text-lg font-bold">Request Date:</h1>
              <h1>{formatDate(el?.createdAt)}</h1>
            </div>
          </div>
        )}
        {compact && (
          <p className="mt-2 text-[13px] leading-relaxed font-bold lg:hidden">
            {el?.items
              ?.map((item) => `${item.name} × ${item.quantity}`)
              .join(" · ")}
          </p>
        )}
        <div className={compact ? "hidden p-5 lg:block" : "p-5"}>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>Quantity</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {el?.items?.map((el) => {
                return (
                  <TableRow key={el.name}>
                    <TableCell className="font-base">{el.name}</TableCell>
                    <TableCell>{el.quantity}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={click} className={compact ? "h-11 w-full font-extrabold" : "w-full"}>
          <CheckCircle2 />
          {nameButton}
        </Button>
      </CardFooter>
    </Card>
  );
};
