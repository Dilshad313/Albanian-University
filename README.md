# Albanian University Platform 🎓

A modern, full-stack academic platform designed to showcase universities and courses in Albania. This application features a premium user interface with real-time administration capabilities, persistent data storage, and a seamless theme system.

## 🚀 Key Features

- **Modern UI/UX**: Built with a "Glassmorphism" design aesthetic, featuring smooth Framer Motion animations and high-quality typography.
- **Dynamic Theme Engine**: Full support for **Dark Mode** and **Light Mode** with smooth transitions and persistent user preferences.
- **Admin Dashboard**: A powerful administrative suite to manage the platform's content.
  - **Live Statistics**: Real-time counters for universities, courses, and student applications.
  - **Content Management**: Add, edit, and delete universities and academic programs.
  - **University Linkage**: Seamlessly connect courses to specific institutions via a smart dropdown system.
  - **Notification System**: In-app notifications for every administrative action taken.
- **Data Persistence**: Uses `LocalStorage` to ensure all added universities and courses remain available even after page refreshes or browser restarts.
- **Advanced Search & Filtering**: Instant search across all content and category-based filtering for academic programs.
- **Image Fallback System**: Robust image handling that automatically displays high-quality placeholders if a provided URL is broken.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15+](https://nextjs.org/)
- **Styling**: [Tailwind CSS v4.0](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State Management**: React Context API
- **Fonts**: Google Poppins

## 📂 Project Structure

```
src/
├── app/              # Next.js App Router (Pages & Layouts)
├── components/       # Reusable UI components (Navbar, Cards, etc.)
├── context/          # Global state (AppContext) for data & themes
├── data/             # Initial demo data and configuration
└── lib/              # Utility functions and helpers
```

## ⚙️ Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```

## 📋 Usage Guide

### Managing Content
- Navigate to the **/admin** route.
- Use the **Universities** tab to add your first institution (provide a Name, Location, Description, and Image URL).
- Use the **Courses** tab to add academic programs and link them to your added universities.
- Use the **Settings** tab to configure platform preferences.

### Theme Switching
- Click the **Sun/Moon icon** in the top navigation bar to toggle between Dark and Light modes. Your preference will be saved automatically.

---

Built for excellence in Albanian higher education. 🇦🇱
