# Professional Portfolio - Bui Van Thanh

A modern, responsive personal portfolio and blog built with **React**, **Vite**, and **TailwindCSS**. This project showcases professional experience, education, pet projects, and contains a dynamic blog system using Markdown.

## 🚀 Features

- **Responsive Design**: Optimized for all devices (Mobile, Tablet, Desktop).
- **Dynamic Blog**: Automatically renders blog posts from `.md` files in the `public/posts` directory.
- **Professional Timeline**: Clear visualization of work experience and education history.
- **Project Showcase**: Dedicated section for pet projects with links to source code and live demos.
- **CV Preview**: Integrated PDF viewer for professional resumes.
- **Google Analytics**: Pre-configured tracking utility for visitor insights.

## 🛠️ Technology Stack

- **Frontend**: React 19, react-router-dom, TailwindCSS
- **Markdown**: react-markdown
- **Build Tool**: Vite
- **Deployment Ready**: Optimized for Vercel, Netlify, or GitHub Pages.

## 📂 Project Structure

```text
my-portfolio/
├── public/                 # Static assets (CV, Blog Posts, Images)
│   ├── cv/                 # Storage for PDF resumes
│   └── posts/              # Markdown (.md) blog files
├── src/
│   ├── assets/             # Global styles and common assets
│   ├── components/         # Reusable UI components
│   │   ├── layout/         # Header, Footer
│   │   ├── blog/           # PostCard, MarkdownReader
│   │   └── portfolio/      # Timeline, ProjectCard, CVPreview
│   ├── data/               # Centralized data (Timeline, Projects, Posts Index)
│   ├── pages/              # Main application views/routes
│   ├── utils/              # Helper functions (Analytics)
│   └── App.jsx             # Routing configuration
└── vite.config.js          # Vite configuration
```

## 🚦 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/thanhbv200585/my-portfolio.git
   ```
2. Navigate to the project directory
   ```bash
   cd my-portfolio
   ```
3. Install dependencies
   ```bash
   npm install
   ```

### Development

Run the development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

Create a production-ready build:
```bash
npm run build
```

## ✍️ Customizing Content

- **About & Skills**: Edit `src/pages/Home.jsx`.
- **Experience/Education**: Update `src/data/timelineData.js`.
- **Projects**: Update `src/data/projectsData.js`.
- **Blog Catalog**: Update `src/data/postsIndex.js`.
- **New Blog Post**: Add a new `.md` file to `public/posts/` and add its metadata to `src/data/postsIndex.js`.

---
Built with ❤️ by [Bui Van Thanh](https://github.com/thanhbv200585)
