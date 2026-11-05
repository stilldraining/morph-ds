// Generated from components/ui/sidebar.docs.ts by npm run guides:build: example 2, "The current path from the router, in a client component". Don't edit.
"use client";

import { usePathname } from "next/navigation";
import { Home, Search } from "lucide-react";

import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";

const places = [
  { href: "/", label: "Home", icon: <Home /> },
  { href: "/search", label: "Search", icon: <Search /> },
];

export function MainPlaces() {
  const path = usePathname();
  return (
    <SidebarMenu>
      {places.map((p) => (
        <SidebarMenuItem key={p.href}>
          <SidebarMenuButton href={p.href} icon={p.icon} isActive={path === p.href}>
            {p.label}
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
