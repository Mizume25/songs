import { type BreadcrumbItem } from './types';
import { Home, Newspaper, User2, Store } from 'lucide-react';

export const ITEMS: BreadcrumbItem[] = [
  {
    label: "Home",
    href: "#",
    icon: Home,
  },
  {
    label: "Noticias",
    href: "#",
    icon: Newspaper,
  },
  {
    label: "Perfil",
    href: "#",
    icon: User2,
  },
  {
    label: "Tienda",
    href: "#",
    icon: Store, 
  },
];
