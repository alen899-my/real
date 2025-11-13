"use client"

import { LayoutDashboard, Users, Settings } from "lucide-react"
import Link from "next/link"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

const items = [
  {
    title: "Dashboard",
    url: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Users",
    url: "/admin/users",
    icon: Users,
  },
  {
    title: "Settings",
    url: "/admin/settings",
    icon: Settings,
  },
]

export function AppSidebar() {
  return (
    <Sidebar className="bg-gradient-to-b from-zinc-950 via-zinc-900 to-black text-zinc-100 border-r border-zinc-800 shadow-lg w-64">
      <SidebarContent>
        <SidebarGroup>
          {/* Title */}
          <SidebarGroupLabel className="text-xl font-semibold tracking-wide text-zinc-200 px-4 py-3 border-b border-zinc-800">
            Admin Panel
          </SidebarGroupLabel>

          {/* Menu */}
          <SidebarGroupContent className="mt-4">
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link
                      href={item.url}
                      className="flex items-center gap-3 px-4 py-2 rounded-lg transition-all duration-200 text-zinc-300 hover:bg-zinc-800 hover:text-white group"
                    >
                      <item.icon className="h-5 w-5 text-zinc-500 group-hover:text-white transition-colors duration-200" />
                      <span className="font-medium">{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Footer */}
      <div className="p-4 mt-auto text-xs text-zinc-500 border-t border-zinc-800">
        © 2025 Admin Console
      </div>
    </Sidebar>
  )
}
