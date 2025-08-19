"use client";

import { Button } from "@/components/ui/button";
import { User } from "@supabase/supabase-js";
import { FilePlus, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { toast } from "sonner";
import { createNoteAction } from "@/actions/notes";

interface NewNoteButtonProps {
  user: User | null;
}

export function NewNoteButton({ user }: NewNoteButtonProps) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleNewNote = async () => {
    if (!user) {
      router.push("/login");
    } else {
      setLoading(true);
      const uuid = uuidv4();
      await createNoteAction(uuid);
      router.push(`/?noteId=${uuid}`);

      toast.success("New note created!", {
        description: "You can start writing your note now.",
      });
      setLoading(false);
    }
  };

  return (
    <Button
      onClick={handleNewNote}
      className="flex items-center gap-2"
      variant="default"
      disabled={loading}
    >
      {loading ? (
        <span className="animate-spin">
          <Loader2 className="h-4 w-4" />
        </span>
      ) : (
        <>
          <FilePlus className="h-4 w-4" />
          Add New Note
        </>
      )}
    </Button>
  );
}
