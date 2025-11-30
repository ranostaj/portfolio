# Hey this is my interactive Portfolio 👋

Welcome! This is my personal portfolio, built with **React**,  and **Tailwind CSS**, designed to look and feel like a terminal. Feel free to explore, fork it, and make it your own!

## 🚀 Live Demo

Check out the live version here: [**ranostaj.com**](https://ranostaj.com)

## ✨ Features

- **TypeScript-first:** 🛡️ Type safety across all components and logic.
- **Functional Components & Hooks:** 🎣 Clean, modular React code using modern best practices.
- **Interactive Terminal UI:** 💻 A fun, command-line interface to explore my profile.
- **Markdown Rendering:** 📝 Experience and education details are rendered from Markdown, making them easy to edit.
- **Responsive Design:** 📱 Looks great on any device, from a large monitor to a mobile phone.
- **TailwindCSS:** 🎨 Utility-first styling for rapid and consistent development.
- **Framer Motion:** ✨ Smooth, accessible animations that bring the UI to life.
- **Lucide Icons:** 🎨 A beautiful and consistent set of SVG icons.
- **Easy Customization:** 🔧 Modular data and components for quick and easy updates.


## 🤖 AI Assistant

This portfolio features an AI assistant powered by Gemini 2.5 flash model. You can ask questions about my experience, skills, and background directly through the terminal interface!

## 📂 Project Structure

Here's a quick overview of how the project is structured:

```
src/
  components/      # UI components (ProfileHeader, TerminalOutput, etc.)
  data/            # Your personal data (profile, work, education, skills)
  hooks/           # Custom React hooks (useCommandHandler, etc.)
  utils/           # Pure utility functions (formatters, etc.)
  assets/          # Static assets (SVG icons, images)
  styles/          # TailwindCSS config and custom styles
public/            # Static files (resume PDF, images)
docs/              # Project documentation
```

## 🛠️ Getting Started

Get this project up and running on your local machine in just a few simple steps.

1.  **Install dependencies:**
    ```bash
    pnpm install
    ```

2.  **Start the development server:**
    ```bash
    pnpm dev
    ```

3.  **Build for production:**
    ```bash
    pnpm build
    ```

## 🎨 Customization

Making this portfolio your own is easy! All personal data is stored in the `/src/data/` directory.

- **Profile Data:** Edit `/src/data/profile.ts` for your name, title, social links, and contact info.
- **Work Experience:** Update `/src/data/work.ts` using Markdown for rich formatting.
- **Education & Skills:** Modify `/src/data/education.ts` and `/src/data/skills.ts`.
- **Resume:** Replace `/public/cv_ranostaj.pdf` with your own PDF.

## 📜 Coding Principles

This project is built with a few key principles in mind to keep the code clean, scalable, and maintainable.

- **Clean Code:** Readable, maintainable, and reusable.
- **Modularization:** Group code by feature, not by type.
- **Type Safety:** TypeScript interfaces for all data and props.
- **Single Responsibility:** Small, focused components and functions.
- **DRY:** Extract reusable logic into hooks and utilities.
- **Accessibility:** Semantic HTML and accessible UI patterns.
- **Documentation:** See the `/docs` folder for more details.

## 🤝 Contributing

Suggestions and contributions are always welcome! If you have an idea to improve the project, feel free to open an issue or submit a pull request.

## License

MIT

---

Built with ❤️ by Jan Ranostaj