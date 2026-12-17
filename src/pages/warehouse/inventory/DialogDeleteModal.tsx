import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { http } from "@/helpers/axios";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";

export default function DialogDeleteModal({
  id,
  triggerClassName,
  showLabel = false,
}: {
  id: string;
  triggerClassName?: string;
  showLabel?: boolean;
}) {
  async function handleDelete() {
    try {
      const data = await http.delete(`/inventory/${id}`, {
        withCredentials: true,
      });

      console.log(data);
      toast.success(data.data.message);
    } catch (error) {
      if (error instanceof Error) {
        // Safely access the error message
        toast.error((error as any)?.response?.data?.message || error.message);
      } else {
        toast.error("An unknown error occurred.");
      }
    }
  }
  return (
    <>
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="neutral" className={triggerClassName}>
            <Trash2 className="h-4 w-4" />
            {showLabel && <span>Delete</span>}
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent className="font-[family-name:Montserrat] max-lg:top-auto max-lg:bottom-0 max-lg:left-0 max-lg:right-0 max-lg:max-w-none max-lg:translate-x-0 max-lg:translate-y-0 max-lg:rounded-b-none">
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This action will permanently delete
              the product data.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="h-11 flex-1 font-extrabold">Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="h-11 flex-1 font-extrabold">
              Continue
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
