import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroupContent,
} from "@/components/ui/sidebar";

import type { NavMainItemsProps } from "../interfaces/ui/NavMainItemsProps";
import { Link, useLocation } from "react-router";
import { ExternalLink } from "lucide-react";

export const NavMainItems = ({ items }: NavMainItemsProps) => {
  const { pathname } = useLocation();

  const activeUrl = items
    .filter(
      (item) => pathname === item.url || pathname.startsWith(`${item.url}/`)
    )
    .sort((a, b) => b.url.length - a.url.length)[0]?.url;

  return (
    <SidebarGroup>
      <SidebarGroupContent className="flex flex-col gap-2">
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                asChild
                isActive={activeUrl === item.url}
                tooltip={item.title}
                className="cursor-pointer"
              >
                <Link to={item.url}>
                  {item.icon && <item.icon className="text-white" />}
                  <span className="text-white">{item.title}</span>
                </Link>
              </SidebarMenuButton>
              <SidebarMenuAction
                asChild
                showOnHover
                className="text-white/70 hover:bg-sidebar-accent hover:text-white peer-hover/menu-button:text-white/80 peer-data-[active=true]/menu-button:text-white/80"
              >
                <Link
                  to={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Abrir ${item.title} en una nueva pestaña`}
                  title="Abrir en una nueva pestaña"
                >
                  <ExternalLink className="size-3.5" />
                </Link>
              </SidebarMenuAction>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
};
