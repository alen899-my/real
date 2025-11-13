"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Users, Settings } from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  const navItems = [
    { name: "Home", href: "/dashboard", icon: Home },
    { name: "Users", href: "/dashboard/users", icon: Users },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
  ];

  return (
    <aside className="h-screen w-64 bg-neutral-900 border-r border-neutral-800 text-gray-200 p-6 flex flex-col">
      <h1 className="text-2xl font-bold mb-8">Vst Inc</h1>

      <nav className="flex flex-col gap-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-2 rounded-lg transition 
                ${isActive ? "bg-blue-600 text-white" : "hover:bg-neutral-800"}`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto text-sm text-neutral-500">
        © {new Date().getFullYear()} Vst Inc
      </div>
    </aside>
  );
}
