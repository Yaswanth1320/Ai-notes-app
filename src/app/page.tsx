import { getUser } from "@/auth/server";
import { AskAIButton } from "@/components/AskAIButton";
import { NewNoteButton } from "@/components/NewNoteButton";
import NoteTextInput from "@/components/NoteTextInput";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { prisma } from "@/db/prisma";

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function HomePage({ searchParams }: Props) {
  const noteIdParam = (await searchParams).noteId;
  const user = await getUser();

  const noteId = Array.isArray(noteIdParam)
    ? noteIdParam[0]
    : noteIdParam || "";

  const note = await prisma.note.findUnique({
    where: { id: noteId, authorId: user?.id },
  });

  return (
    <div className="min-h-screen w-full bg-neutral-50 dark:bg-neutral-900 flex flex-col">
      {/* Header / Toolbar */}
      <header className="w-full border-b bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 shadow-sm px-6 py-3 flex justify-between items-center">
        <div className="flex gap-1 items-center">
          <div>
            <SidebarTrigger className="!mt-0 hover:text-blue-400" />
          </div>
          <h1 className="text-md font-semibold text-neutral-800 dark:text-neutral-100">
            {" "}
            My Notes
          </h1>
        </div>
        <div className="flex gap-3">
          <AskAIButton user={user} />
          <NewNoteButton user={user} />
        </div>
      </header>

      {/* Note Editor Section */}
      <main className="flex-1 flex justify-center p-6">
        <div className="w-full max-w-4xl">
          <NoteTextInput noteId={noteId} startingNoteText={note?.text || ""} />
        </div>
      </main>
    </div>
  );
}
