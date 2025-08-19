"use client";

import { useSearchParams } from "next/navigation";
import { Textarea } from "./ui/textarea";
import { ChangeEvent, useEffect, useState } from "react";
import { updateNoteAction } from "@/actions/notes";
import { useNote } from "@/hooks/useNote";
import { Loader2 } from "lucide-react";
import { debounceTimeout } from "@/lib/constants";

type Props = {
  noteId: string;
  startingNoteText: string | "";
};

let updateTimeout: NodeJS.Timeout;

function NoteTextInput({ noteId, startingNoteText }: Props) {
  const noteIdParam = useSearchParams().get("noteId") || "";
  const { noteText, setNoteText } = useNote();
  const [saving, setSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  useEffect(() => {
    if (noteIdParam === noteId) {
      setNoteText(startingNoteText);
    }
  }, [startingNoteText, noteIdParam, noteId, setNoteText]);

  const handleUpdateNote = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    setNoteText(text);

    clearTimeout(updateTimeout);
    updateTimeout = setTimeout(async () => {
      try {
        setSaving(true);
        await updateNoteAction(noteId, text); // wait for save
        setLastSaved(new Date());
      } finally {
        setSaving(false);
      }
    }, debounceTimeout);
  };

  return (
    <div className="relative w-full max-w-4xl">
      {/* Saving Indicator */}
      <div className="absolute right-4 top-4 text-xs text-muted-foreground">
        {saving ? (
          <div className="animate-pulse flex items-center gap-1">
            <Loader2 className="animate-spin w-3 h-3" />
            Saving...
          </div>
        ) : lastSaved ? (
          <span>Saved</span>
        ) : null}
      </div>

      <Textarea
        value={noteText}
        onChange={handleUpdateNote}
        placeholder="Type your notes here.."
        className="custom-scrollbar mb-4 h-[73vh] w-full resize-none border p-4 placeholder:text-muted-foreground focus-visible:ring-0 focus-visible:ring-offset-0"
      />
    </div>
  );
}

export default NoteTextInput;
