import React from "react";
import { Mail, Phone, Twitter, Github } from "lucide-react";

const AboutPage = () => {
  return (
    <div className="min-h-screen w-full bg-white dark:bg-neutral-950">
      {/* Hero Section */}
      <section className="text-center py-20 px-6 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white">
        <h1 className="text-4xl md:text-5xl font-bold">About NotesApp</h1>
        <p className="mt-3 text-lg opacity-90 max-w-2xl mx-auto">
          We believe note-taking should be simple, powerful, and accessible to
          everyone.
        </p>
      </section>

      {/* Story Section */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-neutral-800 dark:text-neutral-100 mb-6">
          Our Story
        </h2>
        <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
          NotesApp started with a simple mission: make capturing ideas
          effortless. We were frustrated by cluttered, complicated apps, so we
          built one that’s fast, clean, and secure. Today, thousands of users
          rely on NotesApp to organize their thoughts, collaborate with others,
          and boost productivity.
        </p>
      </section>

      {/* Values Section */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 text-center">
          <div className="p-6 rounded-2xl bg-white dark:bg-neutral-800 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold text-indigo-600 dark:text-indigo-400">
              Simplicity
            </h3>
            <p className="mt-2 text-neutral-600 dark:text-neutral-300">
              A clean interface designed to keep you focused on your notes, not
              the tools.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-white dark:bg-neutral-800 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold text-indigo-600 dark:text-indigo-400">
              Security
            </h3>
            <p className="mt-2 text-neutral-600 dark:text-neutral-300">
              Privacy is at our core. Your notes are yours, and only yours.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-white dark:bg-neutral-800 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold text-indigo-600 dark:text-indigo-400">
              Innovation
            </h3>
            <p className="mt-2 text-neutral-600 dark:text-neutral-300">
              We continuously improve with features that make your workflow
              seamless.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold">Get in Touch</h2>
          <p className="mt-3 text-lg opacity-90">
            Have questions, feedback, or partnership ideas? We’d love to hear
            from you!
          </p>
        </div>

        <div className="mt-10 max-w-4xl mx-auto grid md:grid-cols-2 gap-10">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Mail className="w-6 h-6 text-white" />
              <span className="text-lg">psybuilds@gmail.com</span>
            </div>

            <div className="flex items-center gap-3">
              <Github className="w-6 h-6 text-white" />
              <a href="https://github.com" className="hover:underline">
                Source code
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <form className="bg-white dark:bg-neutral-900 p-6 rounded-2xl shadow-md space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-transparent text-neutral-800 dark:text-neutral-200 focus:ring-2 focus:ring-indigo-500 outline-none"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-transparent text-neutral-800 dark:text-neutral-200 focus:ring-2 focus:ring-indigo-500 outline-none"
            />
            <textarea
              placeholder="Your Message"
              rows={4}
              className="w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-transparent text-neutral-800 dark:text-neutral-200 focus:ring-2 focus:ring-indigo-500 outline-none"
            />
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
