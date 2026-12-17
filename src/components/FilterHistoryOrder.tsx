import { Dispatch, SetStateAction } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function FilterHistoryOrder({
  setFilter,
}: {
  setFilter: Dispatch<SetStateAction<string>>;
}) {
  return (
    <>
      <Select onValueChange={setFilter}>
        <SelectTrigger className="h-11 w-full font-bold lg:w-[180px]">
          <SelectValue placeholder="Requested" />
        </SelectTrigger>
        <SelectContent className="font-[family-name:Montserrat]">
          <SelectGroup>
            <SelectItem value="requested">Requested</SelectItem>
            <SelectItem value="approved">Approved</SelectItem>
            <SelectItem value="delivery">Delivery</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </>
  );
}
