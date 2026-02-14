# KPCONSTRUCTION - Luxury Architecture Website

A modern, premium architecture company website built with React 18, TailwindCSS, and React Router. Features elegant animations, dark luxury design, and a clean, scalable architecture.

## 🎨 Features

- **6 Dynamic Pages**: Home, Projects, Services, Blog, About, Contact
- **Animated Background**: Cinematic falling lines animation
- **Hover Card Effects**: Smooth animated cards for projects and blog posts
- **Responsive Design**: Mobile-friendly across all devices
- **React Router**: Full navigation with data mode pattern
- **Mock Data**: Pre-populated projects, blog posts, and team members
- **Reusable Components**: Clean component architecture
- **Dark Luxury Theme**: Elegant minimal design with premium feel

## 📁 Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── AnimatedBackground.tsx    # Cinematic background animation
│   │   ├── AnimatedButton.tsx        # Hover-animated CTA buttons
│   │   ├── BlogCard.tsx              # Reusable blog card with animations
│   │   ├── ProjectCard.tsx           # Reusable project card with animations
│   │   ├── Navbar.tsx                # Responsive navigation with scroll effect
│   │   └── Footer.tsx                # Site footer with links
│   ├── pages/
│   │   ├── Home.tsx                  # Landing page with hero and featured content
│   │   ├── Projects.tsx              # Filterable projects gallery
│   │   ├── Services.tsx              # Services overview with process
│   │   ├── Blog.tsx                  # Blog listing with search and filters
│   │   ├── About.tsx                 # Company story and team
│   │   └── Contact.tsx               # Contact form with validation
│   ├── routes.ts                     # React Router configuration
│   └── App.tsx                       # Root application component
├── data/
│   ├── projects.js                   # Mock project data
│   ├── blog.js                       # Mock blog post data
│   └── team.js                       # Mock team member data
├── styles/
│   ├── animations.css                # Custom animation styles
│   ├── index.css                     # Main stylesheet imports
│   ├── tailwind.css                  # Tailwind base styles
│   └── theme.css                     # Theme tokens
└── main.jsx                          # Application entry point
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or pnpm package manager

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   # or
   pnpm build
   ```

## 📦 Key Dependencies

- **react**: ^18.3.1 - UI library
- **react-router**: ^7.13.0 - Client-side routing
- **lucide-react**: ^0.487.0 - Icon library
- **tailwindcss**: ^4.1.12 - Utility-first CSS framework
- **motion**: ^12.23.24 - Animation library (pre-installed)

## 🎯 Pages Overview

### Home (`/`)
- Hero section with call-to-action
- Company statistics
- Featured projects showcase
- Philosophy section
- Latest blog posts
- Contact CTA

### Projects (`/projects`)
- Category filtering (All, Residential, Commercial, Cultural, Hospitality)
- Animated project cards
- Hover effects with overlay information

### Services (`/services`)
- Six core service offerings
- Four-step process overview
- Client testimonials
- Why choose us section

### Blog (`/blog`)
- Featured post highlight
- Search functionality
- Category filtering
- Animated blog cards

### About (`/about`)
- Company story
- Core values
- Team member profiles
- Awards and recognition

### Contact (`/contact`)
- Contact form with validation
- Office information
- Interactive success message

## 🎨 Design System

### Color Palette
- **Primary Blue**: `#9CC9E3` - Used for links and accents
- **Gold Accent**: `#D0BB57` - Used for highlights and CTAs
- **Text Light**: `#DCE3E7` - Used for body text on dark backgrounds
- **Background**: `#171717` - Main dark background

### Typography
- Clean, modern sans-serif font stack
- Hierarchical heading sizes
- Generous letter-spacing for uppercase text
- Elegant line-heights for readability

### Animations
- **Background Lines**: 7s cubic-bezier animation
- **Card Hover**: 0.3s transform and opacity transitions
- **Button Hover**: Lift effect with glow
- **Scroll Effects**: Navbar transparency on scroll

## 🔧 Customization

### Adding New Projects
Edit `/src/data/projects.js`:
```javascript
{
  id: 9,
  title: "Your Project",
  category: "Residential",
  location: "City, Country",
  image: "https://images.unsplash.com/...",
  year: 2026,
  description: "Project description",
  featured: false
}
```

### Adding New Blog Posts
Edit `/src/data/blog.js`:
```javascript
{
  id: 7,
  title: "Your Article",
  category: "Design",
  date: "2026-02-15",
  readTime: "5 min read",
  excerpt: "Article excerpt",
  image: "https://images.unsplash.com/...",
  featured: false
}
```

### Adding Team Members
Edit `/src/data/team.js`:
```javascript
{
  id: 7,
  name: "Your Name",
  role: "Your Role",
  bio: "Your bio",
  image: "https://images.unsplash.com/..."
}
```

## 🌟 Animation Details

### Animated Background
- Three vertical lines with staggered animations
- Creates falling light effect
- Always behind content (z-index: 0)
- Non-interactive (pointer-events: none)

### Card Animations
- Hover lifts card by 10px
- Overlay darkens from 40% to 80% opacity
- Info section slides up from bottom
- Smooth cubic-bezier easing

### Button Animations
- 3px upward transform on hover
- Glowing box-shadow effect
- Sweeping gradient animation
- Border color transition

## 📱 Responsive Design

- **Mobile**: Single column layouts, hamburger menu
- **Tablet**: Two-column grids, expanded navigation
- **Desktop**: Three-column grids, full navigation bar

## 🛠️ Development Tips

- Components are fully reusable with TypeScript interfaces
- Mock data can be easily replaced with API calls
- All animations use CSS for optimal performance
- Tailwind v4 utilities for rapid styling
- Clean separation of concerns

## 📄 License

This is a demonstration project. Feel free to use and modify for your needs.

## 🤝 Contributing

This is a template project. Fork and customize as needed for your architecture firm or creative agency.

---

**Built with passion for architectural excellence** ✨
