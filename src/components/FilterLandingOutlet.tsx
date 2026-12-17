import { Dispatch, SetStateAction } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { cn } from "@/lib/utils";

const options = [
  { value: "requested", label: "Requested" },
  { value: "delivery", label: "In Delivery" },
];

/** Outlet home status filter: neobrutalism chips below lg (locked
 *  Option A), the existing select returns at lg. Real status values. */
export function FilterLandingOutlet({
  value,
  setFilter,
}: {
  value: string;
  setFilter: Dispatch<SetStateAction<string>>;
}) {
  return (
    <>
      <div
        className="flex gap-2 lg:hidden"
        role="group"
        aria-label="Order status"
      >
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => setFilter(option.value)}
            aria-pressed={value === option.value}
            className={cn(
              "h-10 rounded-full border-2 border-border px-4 text-[13px] font-extrabold shadow-[2px_2px_0_0_var(--border)]",
              value === option.value
                ? "bg-foreground text-background"
                : "bg-secondary-background text-foreground"
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
      <div className="hidden lg:block">
        <Select value={value} onValueChange={setFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Requested" />
          </SelectTrigger>
          <SelectContent className="font-[family-name:Montserrat]">
            <SelectGroup>
              {options.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </>
  );
}
