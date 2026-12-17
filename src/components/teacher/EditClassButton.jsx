import { useState } from "react";
import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import EditClassForm from "@/components/teacher/EditClassForm";

export default function EditClassButton({ klass }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="h-10 w-full gap-1.5 rounded-md sm:w-auto">
          <Pencil className="h-4 w-4" aria-hidden="true" />
          Edit class
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit class</DialogTitle>
          <DialogDescription>
            Change the name, qualification or year group. Students already in the class
            keep their place.
          </DialogDescription>
        </DialogHeader>
        <EditClassForm
          klass={klass}
          onSaved={() => setOpen(false)}
          onCancel={() => setOpen(false)}
        />
      </DialogContent>
    </Dialog>
  );
}