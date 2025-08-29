

# LeetCode Account Finder

A modern, responsive web application built with React + Vite + Tailwind CSS that allows users to search for LeetCode usernames and view their profile information.

## Live Demo

[View Live Application](https://leetcode-profile-finder.vercel.app)

## 🚀 Features

- **Search with Autocomplete**: Type to see username suggestions with real-time filtering
- **Profile Cards**: Display user avatars and direct links to LeetCode profiles
- **Recent Searches**: Automatically saves your last 5 searches for quick access
- **Light/Dark Mode**: Toggle between themes with persistent storage
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Clean UI**: Modern interface with smooth animations and hover effects

## 🛠️ Tech Stack

- **React 18** - Frontend framework
- **Vite** - Build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **JavaScript (ES6+)** - Programming language
- **Local Storage** - For theme and search history persistence

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/atish-dubey/leetcode-profile-finder.git
cd leetcode-profile-finder
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## 🏗️ Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
leetcode-profile-finder/
├── public/
├── src/
│   ├── components/
│   │   ├── SearchBox.jsx
│   │   ├── UserCard.jsx
│   │   ├── RecentSearches.jsx
│   │   └── ThemeToggle.jsx
│   ├── hooks/
│   │   ├── useSearch.js
│   │   └── useTheme.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

⭐ **Star this repository if you found it helpful!**