"use server";
import { createClient } from "@/auth/server";
import { prisma } from "@/db/prisma";

export const loginAction = async (email: string, password: string) => {
  if (!email || !password) {
    throw new Error("Email and password are required.");
  }
  try {
    const { auth } = await createClient();
    const { data } = await auth.signInWithPassword({
      email,
      password,
    });

    return data;
  } catch (error: any) {
    throw new Error(`Failed to log in user: ${error.message}`);
  }
};

export const registerAction = async (
  name: string,
  email: string,
  password: string
) => {
  if (!name || !email || !password) {
    throw new Error("Name, email, and password are required.");
  }
  try {
    const { auth } = await createClient();
    const { data, error } = await auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
        },
      },
    });
    if (error) {
      throw new Error(error.message);
    }
    const userId = data.user?.id;
    if (!userId) {
      throw new Error("Error signing up user: User ID is undefined");
    }

    await prisma.user.create({
      data: {
        id: userId,
        name,
        email,
      },
    });
  } catch (error) {
    throw new Error("Failed to register user");
  }
};

export const logoutAction = async () => {
  try {
    const { auth } = await createClient();
    const { error } = await auth.signOut();
    if (error) {
      throw new Error(`Supabase sign out error: ${error.message}`);
    }
  } catch (error: any) {
    throw new Error(`Failed to log in user: ${error.message}`);
  }
};
