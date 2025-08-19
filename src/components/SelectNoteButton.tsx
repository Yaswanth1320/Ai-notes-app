"use client";
import { useNote } from "@/hooks/useNote";
import { Note } from "@prisma/client";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { SidebarMenuButton } from "./ui/sidebar";
import Link from "next/link";
import { format } from "date-fns";

type Props = {
  note: Note;
};

const SelectNoteButton = ({ note }: Props) => {
  const noteId = useSearchParams().get("noteId") || "";

  const { noteText: selectedNoteText } = useNote();
  const [shouldUseGlobalNoteText, setShouldUseGlobalNoteText] = useState(false);
  const [localNoteText, setLocalNoteText] = useState(note.text);

  useEffect(() => {
    if (noteId === note.id) {
      setShouldUseGlobalNoteText(true);
    } else {
      setShouldUseGlobalNoteText(false);
    }
  }, [noteId, note.id]);

  useEffect(() => {
    if (shouldUseGlobalNoteText) {
      setLocalNoteText(selectedNoteText);
    }
  }, [selectedNoteText, shouldUseGlobalNoteText]);

  const blankNoteText = "EMPTY NOTE";
  let noteText = localNoteText || blankNoteText;
  if (shouldUseGlobalNoteText) {
    noteText = selectedNoteText || blankNoteText;
  }

  return (
    <SidebarMenuButton
      asChild
      className={`items-start gap-0 pr-12 ${
        note.id === noteId ? "bg-sidebar-accent/50" : ""
      }`}
    >
      <Link href={`/?noteId=${note.id}`} className="flex h-fit flex-col">
        {/* Note text */}
        <p className="w-full overflow-hidden truncate text-ellipsis whitespace-nowrap">
          {note.text}
        </p>

        {/* Updated date - consistent across server & client */}
        <p className="text-muted-foreground text-xs">
          {format(new Date(note.updatedAt), "dd/MM/yyyy")}
        </p>
      </Link>
    </SidebarMenuButton>
  );
};

export default SelectNoteButton;
