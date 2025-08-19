import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
} from "@/components/ui/sidebar";
import { getUser } from "@/auth/server";
import { Note } from "@prisma/client";
import { prisma } from "@/db/prisma";
import Link from "next/link";
import { BookText, LogIn, Notebook, Pencil } from "lucide-react";
import SidebarGroupContent from "./SidebarGroupContent";

export async function AppSidebar() {
  const user = await getUser();

  let notes: Note[] = [];
  if (user) {
    notes = await prisma.note.findMany({
      where: { authorId: user.id },
      orderBy: { createdAt: "desc" },
    });
  }

  return (
    <Sidebar className="mt-22 h-screen overflow-x-hidden">
      <SidebarContent className="custom-scrollbar">
        {/* 👇 conditionally center if no user */}
        <SidebarGroup
          className={`h-full flex flex-col ${
            user ? "items-start justify-start" : "justify-center"
          }`}
        >
          <SidebarGroupLabel className="mb-2 mt-2 text-lg flex items-center justify-center">
            {user ? (
              <div className="cursor-pointer flex items-center space-x-2">
                <BookText size={18} />
                <span className="text-md hover:text-blue-400">Your Notes</span>
              </div>
            ) : (
              <div className="flex flex-col items-center space-y-3 text-center px-4">
                {/* Extra info with icons */}
                <div className="flex flex-col items-center space-y-1">
                  <Notebook className="h-8 w-8 text-blue-500" />
                  <h2 className="text-lg font-semibold">Welcome to Notes!</h2>
                </div>

                <p className="text-sm text-gray-500 dark:text-gray-400 max-w-[220px] flex items-center justify-center gap-2">
                  <Pencil className="h-4 w-4 text-gray-400" />
                  Keep track of your ideas, thoughts, and tasks in one place.
                  Login to start writing your personal notes.
                </p>

                {/* Login button */}
                <Link
                  href="/login"
                  className="flex text-sm items-center space-x-2 px-4 py-2 rounded-md bg-black text-white dark:bg-white dark:text-black hover:bg-blue-700 dark:hover:bg-gray-200 transition"
                >
                  <LogIn className="h-5 w-5" />
                  <span>Login</span>
                </Link>

                <p className="text-xs text-gray-400">to see your notes</p>
              </div>
            )}
          </SidebarGroupLabel>

          {/* Only show notes if user is logged in */}
          {user && <SidebarGroupContent notes={notes} />}
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
