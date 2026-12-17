import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import CreateClassForm from "@/components/teacher/CreateClassForm";

/**
 * The "Create class" control. The dialog holds the form; on success the form asks
 * for it to close, and the class list behind it refreshes on its own.
 */
export default function CreateClassButton({ label = "Create class" }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="h-10 w-full gap-1.5 rounded-md sm:w-auto">
          <Plus className="h-4 w-4" aria-hidden="true" />
          {label}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create a class</DialogTitle>
          <DialogDescription>
            Name the class and, if you like, add its qualification and year group. You can
            change these later.
          </DialogDescription>
        </DialogHeader>
        <CreateClassForm onCreated={() => setOpen(false)} onCancel={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}