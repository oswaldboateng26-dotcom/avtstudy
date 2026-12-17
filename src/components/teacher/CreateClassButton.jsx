import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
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

/**
 * Class creation is the next step, not this one. The button opens a notice that
 * says so plainly, rather than a form that would appear to save something.
 */
export default function CreateClassButton({ label = "Create class" }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="h-10 w-full gap-1.5 rounded-md sm:w-auto">
          <Plus className="h-4 w-4" aria-hidden="true" />
          {label}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Creating classes is coming next</DialogTitle>
          <DialogDescription>
            Naming a class, choosing its subject and year group, and sharing a join code
            with students all arrive in the next step. Nothing is saved yet.
          </DialogDescription>
        </DialogHeader>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          Not available yet
        </p>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline" className="h-10 rounded-md">
              Close
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}