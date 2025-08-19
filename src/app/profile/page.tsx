import React from "react";
import { getUser } from "@/auth/server";
import Image from "next/image";
import { Lock } from "lucide-react";

const ProfilePage = async () => {
  const user = await getUser();

  if (!user) {
    return (
      <section className="min-h-screen flex items-center justify-center w-full">
        <div className="text-center px-6">
          {/* Icon */}
          <div className="flex justify-center mb-4">
            <Lock className="w-16 h-16 text-black opacity-90 dark:text-white" />
          </div>

          {/* Text */}
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Login to view the user details
          </h1>
          <p className="text-lg opacity-90">
            Please sign in to access your profile and manage your account.
          </p>
        </div>
      </section>
    );
  }
  // helper to safely format dates
  const formatDate = (value?: string) =>
    value ? new Date(value).toLocaleString() : "Not available";

  return (
    <div className="min-h-screen w-full">
      {/* Profile Card */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="bg-white dark:bg-neutral-900 shadow-lg rounded-2xl p-8 border border-gray-200 dark:border-neutral-800">
          {/* Avatar */}
          <div className="flex justify-center mb-6">
            <Image
              src={"/user.png"}
              alt="User Avatar"
              width={120}
              height={120}
              className="rounded-full border-4 border-indigo-500 shadow-lg"
            />
          </div>

          {/* Name + Email */}
          <h2 className="text-3xl font-bold text-center text-neutral-900 dark:text-white">
            {user.user_metadata.name}
          </h2>
          <p className="text-center text-neutral-500 dark:text-neutral-400 mb-6">
            {user.email}
          </p>

          {/* Tags */}
          <div className="flex justify-center gap-3 mb-8">
            <span className="px-4 py-1 text-sm rounded-full bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400 font-medium">
              {user.role}
            </span>
            <span
              className={`px-4 py-1 text-sm rounded-full font-medium ${
                user.confirmed_at
                  ? "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
                  : "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
              }`}
            >
              {user.confirmed_at ? "Verified" : "Unverified"}
            </span>
          </div>

          {/* Details Grid */}
          <div className="grid md:grid-cols-2 gap-8 text-neutral-700 dark:text-neutral-300">
            <div>
              <h3 className="font-semibold text-indigo-600">
                Email Confirmed At
              </h3>
              <p>{formatDate(user.confirmed_at)}</p>
            </div>
            <div>
              <h3 className="font-semibold text-indigo-600">Last Sign In</h3>
              <p>{formatDate(user.last_sign_in_at)}</p>
            </div>
            <div>
              <h3 className="font-semibold text-indigo-600">Account Created</h3>
              <p>{formatDate(user.created_at)}</p>
            </div>
            <div>
              <h3 className="font-semibold text-indigo-600">Updated At</h3>
              <p>{formatDate(user.updated_at)}</p>
            </div>
            <div>
              <h3 className="font-semibold text-indigo-600">Provider</h3>
              <p>{user.app_metadata?.provider || "Unknown"}</p>
            </div>
          </div>

          {/* Extra Info */}
          <div className="mt-10 p-6 bg-neutral-100 dark:bg-neutral-800 rounded-xl">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-3">
              Additional Info
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400">
              <span className="font-medium">Language:</span>{" "}
              {typeof navigator !== "undefined" ? navigator.language : "en-US"}
            </p>
            <p className="text-neutral-600 dark:text-neutral-400">
              <span className="font-medium">Anonymous:</span>{" "}
              {user.is_anonymous ? "Yes" : "No"}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProfilePage;
