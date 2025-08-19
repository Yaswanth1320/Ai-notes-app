<h3 align="center">Notes App</h3>
<div align="center">
  <div>
    <img src="https://img.shields.io/badge/-Next_JS-black?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="nextjs" />
    <img src="https://img.shields.io/badge/-Prisma-black?style=for-the-badge&logo=prisma&logoColor=white&color=2D3748" alt="prisma" />
    <img src="https://img.shields.io/badge/-Supabase-black?style=for-the-badge&logo=supabase&logoColor=white&color=3ECF8E" alt="supabase" />
    <img src="https://img.shields.io/badge/-OpenAI-black?style=for-the-badge&logo=openai&logoColor=white&color=412991" alt="openai" />
    <img src="https://img.shields.io/badge/-TailwindCSS-black?style=for-the-badge&logo=tailwindcss&logoColor=white&color=38BDF8" alt="tailwindcss" />
    <img src="https://img.shields.io/badge/-Radix_UI-black?style=for-the-badge&logoColor=white&color=7C3AED" alt="radix-ui" />
    <img src="https://img.shields.io/badge/-TypeScript-black?style=for-the-badge&logo=typescript&logoColor=white&color=3178C6" alt="typescript" />
  </div>
</div>

---

## 📋 Table of Contents

- [📋 Table of Contents](#-table-of-contents)
- [🧠 Introduction](#-introduction)
- [⚙️ Tech Stack](#️-tech-stack)
- [📝 Features](#-features)
- [🚀 Getting Started](#-getting-started)
  - [✅ Prerequisites](#-prerequisites)
  - [⚙️ Installation](#️-installation)
  - [🔑 Environment Variables](#-environment-variables)
- [🗄️ Database Setup](#️-database-setup)
- [▶️ Running the Development Server](#️-running-the-development-server)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

---

## 🧠 Introduction

**Notes App** is a cutting-edge, AI-enhanced application designed for seamless note-taking and management. Engineered with a modern tech stack including **Next.js 15**, **Prisma**, and **Supabase**, this platform empowers users to effortlessly write, search, and organize their notes. The integration of **OpenAI** provides intelligent assistance, making it more than just a notes app—it's your personal knowledge base.

---

## ⚙️ Tech Stack

This project leverages a powerful and modern technology stack to deliver a high-performance, scalable, and feature-rich application.

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router & Turbopack)
- **Database:** [Supabase](https://supabase.io/) (PostgreSQL)
- **ORM:** [Prisma](https://www.prisma.io/)
- **Authentication & SSR:** [Supabase Auth Helpers](https://supabase.com/docs/guides/auth/auth-helpers/nextjs)
- **AI Integration:** [Azure AI Inference](https://azure.microsoft.com/en-us/services/cognitive-services/openai-service/) & [OpenAI](https://openai.com/)
- **UI Components:** [Radix UI](https://www.radix-ui.com/) & [Lucide Icons](https://lucide.dev/) with [ShadCN](https://ui.shadcn.com/) patterns
- **Styling:** [TailwindCSS](https://tailwindcss.com/) with `tw-animate-css`
- **Language:** [TypeScript](https://www.typescriptlang.org/)

---

## 📝 Features

- **Rich Text Notes:** Create and manage long-form notes with a modern editor and enjoy instant, real-time syncing.
- **AI Assistant:** Interact with your notes through an integrated AI, allowing you to ask questions and get insights from your content.
- **Smart Search:** Quickly find any note with a powerful, fuzzy search implementation powered by [Fuse.js](https://fusejs.io/).
- **Autosave Indicator:** A seamless, Google Docs-like auto-saving feature that provides visual feedback on the status of your notes.
- **Dark Mode:** A beautifully designed dark mode, easily switchable with `next-themes`, for a comfortable viewing experience in any lighting.
- **Fully Responsive UI:** A minimal, clean, and mobile-friendly interface that ensures a great user experience on any device.

---

## 🚀 Getting Started

Follow these instructions to set up and run the project locally.

### ✅ Prerequisites

- [Node.js](https://nodejs.org/en) (v18 or higher)
- [npm](https://www.npmjs.com/), [yarn](https://yarnpkg.com/), or [pnpm](https://pnpm.io/)
- [Git](https://git-scm.com/)
- A **Supabase Project** for database and authentication.
- An **Azure AI** or **OpenAI** API Key for AI features.

### ⚙️ Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/your-username/notes-app.git
    cd notes-app
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    ```

### 🔑 Environment Variables

Create a `.env.local` file in the root of your project and add the following environment variables. You can get these values from your Supabase and OpenAI dashboards.

```env
DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@[AWS-ENDPOINT].supabase.co:5432/postgres"
SUPABASE_URL="YOUR_SUPABASE_URL"
SUPABASE_ANON_KEY="YOUR_SUPABASE_ANON_KEY"
NEXT_PUBLIC_BASE_URL="http://localhost:3000"
NEXT_PUBLIC_OPENAI_API_KEY="YOUR_OPENAI_API_KEY"
```

## 🗄️ Database Setup

Run the following command to apply the database migrations using Prisma:
code

```bash
npx prisma db push
```

## ▶️ Running the Development Server

Start the development server with:

```
npm run dev
```

Open http://localhost:3000 in your browser to see the application running.

## 🤝 Contributing

Contributions are welcome! If you have any ideas, suggestions, or bug reports, please open an issue or submit a pull request.

## 📄 License

This project is licensed under the MIT License. See the LICENSE file for more details.
