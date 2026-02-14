import { createBrowserRouter } from "react-router";
import { AnimatedBackground } from "./components/AnimatedBackground";
import { LightAnimatedBackground } from "./components/LightAnimatedBackground";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { useTheme } from "./context/ThemeContext";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import Services from "./pages/Services";
import Blog from "./pages/Blog";
import BlogDetail from "./pages/BlogDetail";
import About from "./pages/About";
import Contact from "./pages/Contact";

// Root layout component
function RootLayout({ children }: { children: React.ReactNode }) {
  const { theme } = useTheme();
  
  return (
    <div className={`min-h-screen relative transition-colors duration-500 ${
      theme === 'dark' ? 'bg-[#171717] text-white' : 'bg-[#B01D00] text-[#F5EDEB]'
    }`}>
      {theme === 'dark' ? <AnimatedBackground /> : <LightAnimatedBackground />}
      <Navbar />
      <main className="relative z-10">
        {children}
      </main>
      <Footer />
    </div>
  );
}

// Wrapper components for each route
function HomePage() {
  return <RootLayout><Home /></RootLayout>;
}

function ProjectsPage() {
  return <RootLayout><Projects /></RootLayout>;
}

function ProjectDetailPage() {
  return <RootLayout><ProjectDetail /></RootLayout>;
}

function ServicesPage() {
  return <RootLayout><Services /></RootLayout>;
}

function BlogPage() {
  return <RootLayout><Blog /></RootLayout>;
}

function BlogDetailPage() {
  return <RootLayout><BlogDetail /></RootLayout>;
}

function AboutPage() {
  return <RootLayout><About /></RootLayout>;
}

function ContactPage() {
  return <RootLayout><Contact /></RootLayout>;
}

function NotFoundPage() {
  return (
    <RootLayout>
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-white mb-4">404</h1>
          <p className="text-xl text-white/70 mb-8">Page not found</p>
          <a href="/" className="text-[#9CC9E3] hover:text-[#D0BB57] transition-colors">
            Return Home
          </a>
        </div>
      </div>
    </RootLayout>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: HomePage,
  },
  {
    path: "/projects",
    Component: ProjectsPage,
  },
  {
    path: "/projects/:id",
    Component: ProjectDetailPage,
  },
  {
    path: "/services",
    Component: ServicesPage,
  },
  {
    path: "/blog",
    Component: BlogPage,
  },
  {
    path: "/blog/:id",
    Component: BlogDetailPage,
  },
  {
    path: "/about",
    Component: AboutPage,
  },
  {
    path: "/contact",
    Component: ContactPage,
  },
  {
    path: "*",
    Component: NotFoundPage,
  },
]);