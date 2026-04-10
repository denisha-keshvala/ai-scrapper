# ⛏️ ProspectMiner AI

**Intelligent Lead Scraper & AI Enrichment Engine**

ProspectMiner AI is a modern web application designed to streamline the lead generation process. It allows users to discover business listings, enrich them with AI-powered insights, score prospects based on custom criteria, and export the results — all within a single, high-performance workflow.

---

## ✨ Features

- 🔍 **Intelligent Discovery**: Rapidly scrape business listings based on category and location.
- 🧠 **AI Enrichment**: Automatically generate business summaries and email formats using simulated AI processing.
- 📊 **Lead Scoring**: Advanced scoring system (High, Medium, Low) based on prospect quality and match.
- 📈 **Results Dashboard**: Elegant, filterable table for managing discovered leads.
- 📥 **CSV Export**: Instantly download your enriched lead lists for use in your CRM.
- 🌗 **Dark Mode First**: Gorgeous dark-themed UI with glassmorphism and smooth animations.

## 🚀 Tech Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Components**: [Shadcn/UI](https://ui.shadcn.com/) + [Radix UI](https://www.radix-ui.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State Management**: [TanStack Query (React Query)](https://tanstack.com/query/latest)
- **Forms**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)

## 🛠️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18.0.0 or higher)
- [npm](https://www.npmjs.com/) or [Bun](https://bun.sh/)

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd lead-genius-engine
   ```

2. **Install dependencies**:
   ```bash
   npm install
   # or
   bun install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   # or
   bun dev
   ```

4. **Open the application**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```bash
src/
├── app/            # Next.js App Router (Layouts, Pages, Styles)
├── components/     # Reusable UI components
│   └── ui/         # Shadcn/UI primitives
├── hooks/          # Custom React hooks
├── lib/            # Utility functions, business logic, and types
└── test/           # Unit and integration tests
```

## 📜 Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Builds the application for production.
- `npm run start`: Starts the production server.
- `npm run lint`: Runs ESLint for code quality checks.
- `npm run test`: Runs the test suite using Vitest.

---

Built with ❤️ by your Next.js Expert.
