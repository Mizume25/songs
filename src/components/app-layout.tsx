import type React from "react";
import { Music } from "lucide-react";
import { ITEMS } from "../types/constants";

interface AppLayoutProps {
  children: React.ReactNode
}

/**
 * 
 * Layout principal
 */
export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <AppMain>
      <AppNav />
      <section className="mx-auto mt-8 min-h-96 w-full max-w-5xl rounded-xl bg-primary px-4 py-8">
        {children}
      </section>
    </AppMain>
  )
}

/**
 *
 * Contenedor Padre
 *
 */
const AppMain = ({ children }: AppLayoutProps) => {
  return (
    <main className="m-0 min-h-screen w-full bg-tertiary p-0 text-secondary-foreground">
      {children}
    </main>
  )
}

/**
 *
 * Nav
 *
 */
const AppNav = () => {
  return (
    <header className="sticky top-0 z-10 bg-secondary/90 shadow-lg backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <a href="#" className="flex items-center gap-2 text-xl font-bold tracking-tight">
          <Music size={24} className="text-primary-foreground" />
          Songs
        </a>
        <ul className="flex items-center gap-1 sm:gap-2">
          <NavItems />
        </ul>
      </nav>
    </header>
  )
}


const NavItems = () => {
  return ITEMS.map((p) => {
    const Icon = p.icon;
    return (
      <li key={p.label}>
        <a
          href={p.href}
          className="flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition-colors hover:bg-primary hover:text-white"
        >
          <Icon size={18} />
          <span className="hidden sm:inline">{p.label}</span>
        </a>
      </li>
    );
  });
}
