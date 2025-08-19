"use client";

import { logoutAction } from "@/actions/user";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export const LogoutButton = () => {
  const router = useRouter();

  return (
    <form
      action={async () => {
        try {
          await logoutAction();
          toast.success("Logout successful!", {
            description: "You have successfully logged out.",
          });
        //   router.refresh();
          router.replace("/login");
        } catch (error: any) {
          toast.error(error.message || "Something went wrong.");
        }
      }}
    >
      <Button variant="outline" type="submit">
        Logout
      </Button>
    </form>
  );
};
