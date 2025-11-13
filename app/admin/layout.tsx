"use client"

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/ui/side-bar"
import WelcomeBar from "@/components/welcomebar" // ✅ Must be PascalCase when importing a React component

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      {/* Sidebar */}
      <AppSidebar />

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 min-h-screen bg-background text-foreground">
      
        <WelcomeBar />

    
        <main className="flex-1 ">
          <SidebarTrigger className="mb-1" />
          {children}
        </main>
      </div>
    </SidebarProvider>
  )
}
