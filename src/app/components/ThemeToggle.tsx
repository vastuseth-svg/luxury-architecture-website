import { useTheme } from '../context/ThemeContext';
import { Moon, Sun } from 'lucide-react';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative w-14 h-7 rounded-full bg-white/10 dark:bg-white/10 light:bg-black/10 
                 transition-all duration-300 hover:bg-white/20 dark:hover:bg-white/20 light:hover:bg-black/20
                 focus:outline-none focus:ring-2 focus:ring-[#9CC9E3] group"
      aria-label="Toggle theme"
    >
      <div
        className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white dark:bg-white light:bg-[#171717]
                    transition-all duration-300 flex items-center justify-center
                    ${theme === 'light' ? 'translate-x-7' : 'translate-x-0'}`}
      >
        {theme === 'dark' ? (
          <Moon className="w-3 h-3 text-[#171717]" />
        ) : (
          <Sun className="w-3 h-3 text-white" />
        )}
      </div>
    </button>
  );
}
