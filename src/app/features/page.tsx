"use client";

import React from "react";
import {
  Brain,
  ShieldCheck,
  Database,
  MonitorSmartphone,
  FileText,
  Share2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const currentFeatures = [
  {
    icon: <Brain className="w-8 h-8 text-indigo-600" />,
    title: "AI-Powered Notes",
    desc: "Generate summaries, extract key points, and organize your notes intelligently using AI.",
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-indigo-600" />,
    title: "Secure Authentication",
    desc: "Authentication powered by Supabase for seamless and secure sign-in & sign-up.",
  },
  {
    icon: <Database className="w-8 h-8 text-indigo-600" />,
    title: "Prisma ORM Integration",
    desc: "Robust database management with Prisma ORM ensures reliability and scalability.",
  },
  {
    icon: <MonitorSmartphone className="w-8 h-8 text-indigo-600" />,
    title: "Modern UI/UX",
    desc: "A clean, responsive, and accessible design built with the latest frontend technologies.",
  },
];

const futureFeatures = [
  {
    icon: <FileText className="w-8 h-8 text-indigo-600" />,
    title: "Markdown Editor",
    desc: "Write and format notes with rich markdown support for developers and power users.",
  },
  {
    icon: <Share2 className="w-8 h-8 text-indigo-600" />,
    title: "File Sharing",
    desc: "Collaborate better by attaching and sharing files directly within your workspace.",
  },
];

const FeaturesPage = () => {
  return (
    <div className="min-h-screen w-full bg-neutral-50 dark:bg-neutral-950">
      {/* Page Title */}
      <section className="text-center py-16 px-6 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white mb-5">
        <h1 className="text-4xl md:text-5xl font-bold">Features</h1>
        <p className="mt-3 text-lg opacity-90 max-w-2xl mx-auto">
          Explore the powerful features of our Notes App designed to enhance
          your productivity and note-taking experience.
        </p>
      </section>
      <div className="max-w-6xl mx-auto">
        {/* Current Features */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-neutral-800 dark:text-neutral-200 mb-6">
            Available Now
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {currentFeatures.map((feature, index) => (
              <Card
                key={index}
                className="shadow-sm border border-neutral-200 dark:border-neutral-800 hover:shadow-md transition"
              >
                <CardHeader className="flex flex-row items-center gap-4">
                  {feature.icon}
                  <CardTitle className="text-lg text-neutral-800 dark:text-neutral-100">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    {feature.desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Coming Soon */}
        <section>
          <h2 className="text-2xl font-semibold text-neutral-800 dark:text-neutral-200 mb-6">
            Coming Soon 🚀
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {futureFeatures.map((feature, index) => (
              <Card
                key={index}
                className="shadow-sm border border-dashed border-indigo-300 dark:border-indigo-700 bg-indigo-50/40 dark:bg-indigo-950/20"
              >
                <CardHeader className="flex flex-row items-center gap-4">
                  {feature.icon}
                  <CardTitle className="text-lg text-indigo-700 dark:text-indigo-400">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-neutral-700 dark:text-neutral-300">
                    {feature.desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default FeaturesPage;
