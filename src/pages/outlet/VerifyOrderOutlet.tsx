"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { http } from "@/helpers/axios";
import type { OrderStatus, OrderType } from "@/types";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  MapPin,
  Store,
  XCircle,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { BadgeStatusColor } from "@/components/BadgeStatusColor";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

// Interface for verified items
interface VerifiedItem {
  isChecked: boolean;
  quantity: number;
  name: string;
  unit: string;
  _id: string;
  isQuantityMatch: boolean;
}

export default function VerifyOrderOutlet() {
  const [detail, setDetail] = useState<OrderType>({
    _id: "",
    orderId: "",
    driver: {
      _id: "",
      username: "",
      name: "",
      role: "driver",
    },
    outlet: {
      _id: "",
      username: "",
      name: "",
      role: "outlet",
    },
    status: "requested", // Assign a valid default value from the allowed types
    notes: "",
    createdAt: "",
    updatedAt: "",
    items: [], // Use an empty array without a semicolon
  });
  const [verifiedItems, setVerifiedItems] = useState<
    Record<string, VerifiedItem>
  >({});
  const [allVerified, setAllVerified] = useState(false);
  // const [allQuantityMatch, setAllQuantityMatch] = useState(false);
  const [notes, setNotes] = useState("");
  const [orderStatus, setOrderStatus] = useState<"completed" | "rejected">(
    "completed"
  );
  const [dialogOpen, setDialogOpen] = useState(false);

  const params = useParams();
  const navigate = useNavigate();
  const { orderId } = params;

  useEffect(() => {
    fetchDetailOrder();
  }, []);

  // Check if all items are verified and quantities match
  useEffect(() => {
    if (detail?.items && detail.items.length > 0) {
      // Initialize verifiedItems if empty
      if (Object.keys(verifiedItems).length === 0) {
        const initialVerified: Record<string, VerifiedItem> = {};
        detail.items.forEach((item) => {
          initialVerified[item._id] = {
            isChecked: false,
            quantity: item.quantity,
            name: item.name,
            unit: item.unit,
            _id: item._id,
            isQuantityMatch: true,
          };
        });
        setVerifiedItems(initialVerified);
      }

      // Check if all items are verified
      const allChecked = detail.items.every(
        (item) => verifiedItems[item._id]?.isChecked
      );
      setAllVerified(allChecked);

      // Check if all quantities match
      // const quantityMatch = detail.items.every((item) => {
      //   const verifiedItem = verifiedItems[item._id];
      //   return verifiedItem?.isQuantityMatch;
      // });
      // setAllQuantityMatch(quantityMatch);
    }
  }, [detail, verifiedItems]);

  async function fetchDetailOrder() {
    try {
      const data = await http.get(`/outlet/orders/${orderId}`, {
        withCredentials: true,
      });
      console.log(data.data);
      setDetail(data.data);
    } catch (error) {
      console.log(error);
    }
  }

  // Handle item verification
  const handleVerifyItem = (
    itemId: string,
    isChecked: boolean,
    actualQuantity: number
  ) => {
    setVerifiedItems((prev) => {
      const item = prev[itemId];
      if (!item) return prev;

      // Find original item to get expected quantity
      const originalItem = detail.items?.find((i) => i._id === itemId);
      const expectedQuantity = originalItem?.quantity || 0;

      // Check if actual quantity matches expected
      const isQuantityMatch = actualQuantity === expectedQuantity;

      return {
        ...prev,
        [itemId]: {
          ...item,
          isChecked,
          quantity: actualQuantity,
          isQuantityMatch,
        },
      };
    });
  };

  async function submitVerification(id: string) {
    try {
      // Prepare verification data
      const verifiedData = {
        orderId: id,
        items: Object.values(verifiedItems).map((item) => ({
          itemId: item._id,
          isVerified: item.isChecked,
          actualQuantity: item.quantity,
          isQuantityMatch: item.isQuantityMatch,
        })),
        status: orderStatus,
        notes: notes,
      };

      const itemsAndBooleanChecked = verifiedData.items.map((el) => {
        return {
          productId: el.itemId,
          status: el.isVerified,
        };
      });
      console.log(itemsAndBooleanChecked, "<--- item yang disubmit");

      console.log("Submitting verification:", verifiedData);

      async function submitPerItem(productId: string, status: boolean) {
        console.log({ productId, status }, "<------ yang dikirim ke API");

        const data = await http.patch(
          `/outlet/orders/${id}`,
          {
            productId: productId,
            status: String(status),
          },
          {
            withCredentials: true,
          }
        );

        return data;
      }

      let submittedBool = false;

      for (const el of itemsAndBooleanChecked) {
        const submitted = await submitPerItem(el.productId, el.status);
        if (submitted.status === 200) {
          submittedBool = true;
        }
        console.log(submitted.data.message, submittedBool);
      }

      const submittedVerify = await http.patch(
        `/orders/${id}`,
        {
          status: verifiedData.status,
          notes: verifiedData.notes,
        },
        {
          withCredentials: true,
        }
      );

      console.log(
        submittedVerify.data,
        "<------ ubah status dari deliverY ke rejected / completed"
      );

      // // Navigate to status page
      navigate(`/outlet/status/${id}`);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="font-[family-name:Montserrat] bg-[url('data:image/svg+xml,%3csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2032%2032%27%20width=%2732%27%20height=%2732%27%20fill=%27none%27%20stroke=%27rgb(0%200%200%20/%200.2)%27%3e%3cpath%20d=%27M0%20.5H31.5V32%27/%3e%3c/svg%3e')] flex flex-col justify-start items-center min-h-screen w-full">
      <div className="flex w-full max-w-6xl flex-col items-center justify-center px-4 pt-4 pb-28 lg:px-5 lg:pt-5 lg:pb-24">
        <div className="w-full">
          <h1 className="text-[23px] leading-tight font-extrabold lg:text-2xl">
            Check Order Items
          </h1>
          <p className="mt-1 text-[13px] font-semibold opacity-65">
            Verify each item against the actual quantity received
          </p>
        </div>

        {/* Alert for quantity verification */}
        <div className="w-full py-3">
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Attention</AlertTitle>
            <AlertDescription>
              Please ensure that the actual quantity is equal to the expected
              quantity for the purpose of valid verification!
            </AlertDescription>
          </Alert>
        </div>

        <div className="w-full py-3">
          <Card>
            <CardContent>
              <div>
                <div className="w-full flex justify-between items-center">
                  <h1>Order Receipent</h1>
                  <h1>{detail?.orderId}</h1>
                </div>
                <h1 className="py-2.5 text-2xl">{detail?.outlet?.name}</h1>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex w-full flex-col gap-3 py-2">
          {detail?.items?.map((el) => {
            const verifiedItem = verifiedItems[el?._id];
            const isItemVerified = verifiedItem?.isChecked || false;
            const itemQuantity = verifiedItem?.quantity || 0;
            const isQuantityMatch = verifiedItem?.isQuantityMatch;

            return (
              <Card
                key={el?._id}
                className={!isQuantityMatch ? "border-red-500" : ""}
              >
                <CardHeader>
                  <div className="w-full flex justify-between items-center">
                    <div className="flex w-full items-center gap-2">
                      <label
                        htmlFor={`item-${el?._id}`}
                        className="flex size-11 shrink-0 cursor-pointer items-center justify-center"
                        aria-label={`Verify ${el?.name}`}
                      >
                        <Checkbox
                        id={`item-${el?._id}`}
                        checked={isItemVerified}
                        onCheckedChange={(checked) => {
                          handleVerifyItem(
                            el?._id,
                            checked === true,
                            itemQuantity
                          );
                        }}
                          className="h-6 w-6 border-2 border-black"
                        />
                      </label>
                      <h1 className="font-extrabold">{el?.name}</h1>
                    </div>

                    {isItemVerified && (
                      <Badge className="bg-green-500 text-white px-3 py-1 rounded-md flex items-center gap-1">
                        <Check className="h-4 w-4" /> Verified
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-col">
                      <h1>Expected</h1>
                      <h1>
                        {el?.quantity} {el?.unit}
                      </h1>
                    </div>
                    <div className="flex flex-col">
                      <h1>Actual Quantity</h1>
                      <div className="flex gap-2 items-center">
                        <Input
                          id={`quantity-${el?._id}`}
                          type="text"
                          inputMode="numeric"
                          className={`h-11 w-24 text-base font-extrabold ${
                            !isQuantityMatch
                              ? "border-red-500 bg-red-50"
                              : "border-black"
                          }`}
                          value={itemQuantity}
                          onChange={(e) => {
                            const newValue = e.target.value;
                            // Allow empty string or valid numbers only
                            if (newValue === "" || /^\d+$/.test(newValue)) {
                              const newQuantity =
                                newValue === "" ? 0 : Number.parseInt(newValue);
                              handleVerifyItem(el?._id, false, newQuantity);
                            }
                          }}
                        />
                        <span>{el?.unit}</span>
                      </div>
                      {!isQuantityMatch && (
                        <p className="text-red-500 text-sm mt-1">
                          Different check, expected: {el?.quantity} {el?.unit}
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-30 flex bg-[#e8eef7]/95 py-2 backdrop-blur lg:bg-transparent lg:py-0 lg:backdrop-blur-none items-center justify-center px-4 font-[family-name:Montserrat] lg:bottom-4">
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="h-[54px] w-full max-w-6xl text-[15px] font-black" disabled={!allVerified}>
              <CheckCircle2 className="mr-2 h-4 w-4" />
              Complete check
            </Button>
          </DialogTrigger>
          <DialogContent className="max-h-[92dvh] sm:max-w-lg max-lg:top-auto max-lg:right-0 max-lg:bottom-0 max-lg:left-0 max-lg:max-w-none max-lg:translate-x-0 max-lg:translate-y-0 max-lg:rounded-b-none">
            <DialogHeader>
              <DialogTitle className="font-[family-name:Montserrat]">
                Order Verification
              </DialogTitle>
              <DialogDescription className="font-[family-name:Montserrat]">
                Select the order status, and add the notes if necessary.
              </DialogDescription>
            </DialogHeader>

            <div className="-mx-6 max-h-[58dvh] overflow-y-auto px-6 text-sm lg:max-h-[500px]">
              <Card className="border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-6 bg-blue-50">
                <CardHeader className="border-b-4 border-black ">
                  <CardTitle className="font-[family-name:Montserrat] text-xl flex items-center gap-2">
                    <Store className="h-5 w-5" />
                    Order Recipient
                  </CardTitle>
                </CardHeader>
                <CardContent className="font-[family-name:Montserrat]">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <h2 className="text-2xl font-bold">
                        {detail?.outlet?.name}
                      </h2>
                      <BadgeStatusColor
                        status={detail?.status as OrderStatus}
                      />
                    </div>
                    <p className="text-gray-600 flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      <span>Order {detail?.orderId}</span>
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="font-[family-name:Montserrat] border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-6">
                <CardHeader className="border-b-4 border-black">
                  <CardTitle className="text-xl font-bold">
                    Order Status
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup
                    value={orderStatus}
                    onValueChange={(value) =>
                      setOrderStatus(value as "completed" | "rejected")
                    }
                    className="space-y-4 mt-2"
                  >
                    <div className="flex min-h-11 items-center space-x-2">
                      <RadioGroupItem value="completed" id="completed" />
                      <Label
                        htmlFor="completed"
                        className="flex items-center gap-2"
                      >
                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                        <span className="font-medium">
                          Receive this Order (Completed)
                        </span>
                      </Label>
                    </div>
                    <div className="flex min-h-11 items-center space-x-2 font-[family-name:Montserrat]">
                      <RadioGroupItem value="rejected" id="rejected" />
                      <Label
                        htmlFor="rejected"
                        className="flex items-center gap-2"
                      >
                        <XCircle className="h-5 w-5 text-red-600" />
                        <span className="font-[family-name:Montserrat] font-medium">
                          Reject this Order (Rejected)
                        </span>
                      </Label>
                    </div>
                  </RadioGroup>

                  <div className="mt-4">
                    <h3 className="font-medium mb-2">
                      Notes{" "}
                      {orderStatus === "rejected"
                        ? "(Wajib diisi jika menolak)"
                        : ""}
                    </h3>
                    <Textarea
                      placeholder={
                        orderStatus === "rejected"
                          ? "Explain rejection reason..."
                          : "Add notes if necessary..."
                      }
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className={`text-base ${
                        orderStatus === "rejected" && !notes
                          ? "border-red-500"
                          : ""
                      }`}
                    />
                    {orderStatus === "rejected" && !notes && (
                      <p className="text-red-500 text-sm mt-1">
                        The notes is required while order status is rejected.
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>

              <div className="font-[family-name:Montserrat] mb-6">
                <h2 className="text-xl font-bold mb-4">Verified items:</h2>
                <p className="text-muted-foreground mb-4">
                  Here is a list of items that have been checked:
                </p>

                <Card className="pt-0 pb-0">
                  <div className="border-b-4 border-black bg-green-500 text-white p-4">
                    <div className="flex items-center">
                      <Check className="h-5 w-5 mr-2" />
                      <p className="font-bold">All items have been checked</p>
                    </div>
                  </div>
                  <div className="flex flex-col lg:hidden">
                    {detail?.items?.map((item) => {
                      const verifiedItem = verifiedItems[item._id];
                      return (
                        <div
                          key={item._id}
                          className="flex items-center justify-between gap-3 border-b border-black/15 px-4 py-3 last:border-b-0"
                        >
                          <div className="min-w-0">
                            <p className="font-extrabold">{item.name}</p>
                            <p className="text-xs font-semibold opacity-65">
                              Expected {item.quantity} {item.unit} · Actual{" "}
                              {verifiedItem?.quantity || item.quantity}{" "}
                              {item.unit}
                            </p>
                          </div>
                          {verifiedItem?.isChecked ? (
                            <span className="inline-flex shrink-0 items-center gap-1 font-bold text-green-700">
                              <Check className="h-4 w-4" /> Verified
                            </span>
                          ) : (
                            <span className="shrink-0 font-bold opacity-60">
                              Not Verified
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  <div className="hidden lg:block">
                  <Table className="font-[family-name:Montserrat]">
                    <TableHeader>
                      <TableRow>
                        <TableHead>Product</TableHead>
                        <TableHead>Expectation</TableHead>
                        <TableHead>Actual</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {detail?.items?.map((item) => {
                        const verifiedItem = verifiedItems[item._id];
                        return (
                          <TableRow key={item._id}>
                            <TableCell>{item.name}</TableCell>
                            <TableCell>
                              {item.quantity} {item.unit}
                            </TableCell>
                            <TableCell>
                              {verifiedItem?.quantity || item.quantity}{" "}
                              {item.unit}
                            </TableCell>
                            <TableCell>
                              {verifiedItem?.isChecked ? (
                                <span className="inline-flex items-center gap-1 text-green-950">
                                  <Check className="h-4 w-4" /> Verified
                                </span>
                              ) : (
                                "Not Verified"
                              )}
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                  </div>
                </Card>
              </div>
            </div>

            <DialogFooter className="font-[family-name:Montserrat]">
              <Button
                onClick={() => submitVerification(detail?._id)}
                className="h-11 w-full font-extrabold"
                disabled={orderStatus === "rejected" && !notes}
                variant={orderStatus === "completed" ? "default" : "neutral"}
              >
                {orderStatus === "completed" ? (
                  <>
                    <CheckCircle2 className="mr-2 h-4 w-4" />
                    Receive this order
                  </>
                ) : (
                  <>
                    <XCircle className="mr-2 h-4 w-4" />
                    Reject this order
                  </>
                )}
              </Button>
              <DialogClose asChild>
                <Button variant="neutral" className="h-11 font-extrabold">Cancel</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
