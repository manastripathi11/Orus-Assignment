import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductPreview from './components/ProductPreview';
import CompanyGrid from './components/CompanyGrid';

const THEME_STORAGE_KEY = 'notus-theme';

const companies = [
  'Hippocratic AI',
  'Modal',
  'incident.io',
  'Primer',
  'Attention',
  'bill',
  'granola',
  'Bridge',
  'Stripe',
  'OpenAI',
  'Vercel',
  'Supabase',
  'Linear',
  'Replit',
  'Notion',
  'Figma',
];

function getInitialTheme() {
  if (typeof window === 'undefined') {
    return false;
  }

  const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);

  if (storedTheme === 'dark') {
    return true;
  }

  if (storedTheme === 'light') {
    return false;
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function App() {
  const [isDarkMode, setIsDarkMode] = useState(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDarkMode);
    window.localStorage.setItem(THEME_STORAGE_KEY, isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  return (
    <div className="min-h-screen bg-white text-ink transition-colors duration-300 dark:bg-black dark:text-white">
      <Navbar isDarkMode={isDarkMode} onToggleDarkMode={() => setIsDarkMode((current) => !current)} />
      <div className="relative overflow-hidden transition-colors duration-300">
        <div className="absolute inset-0 bg-grid-pattern opacity-100 dark:opacity-60" aria-hidden="true" />
        <div
          className="absolute inset-0 bg-white/75 transition-colors duration-300 dark:bg-black/85"
          aria-hidden="true"
        />
        <div className="relative">
          <Hero />
        </div>
      </div>
      <ProductPreview />
      <CompanyGrid companies={companies} />
    </div>
  );
}

export default App;