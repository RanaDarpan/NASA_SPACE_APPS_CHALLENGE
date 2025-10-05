"use client";
import React from "react";
import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
} from "@/components/ui/sidebar";
import Header from "@/components/Header";
import SidePanel from "@/components/SidePanel";
import AppSidebar from "@/components/Sidebar";
import MapLoader from "./MapLoader";
import { useAppContext } from "@/context/AppContext";

export default function AppLayout() {
  const { isSidebarOpen, setSidebarOpen } = useAppContext();

  return (
    <SidebarProvider open={isSidebarOpen} onOpenChange={setSidebarOpen} side="left">
      <div className="flex h-screen w-full flex-row bg-background text-foreground">
        <Sidebar
          collapsible="icon"
          variant="sidebar"
          className="border-r border-border shadow-lg"
        >
          <AppSidebar />
        </Sidebar>
        <div className="flex flex-1 flex-col overflow-hidden">
          <Header />
          <SidebarInset className="relative flex-1">
             <div className="absolute inset-0 m-4 rounded-lg shadow-2xl shadow-black/20 overflow-hidden">
              <MapLoader />
            </div>
          </SidebarInset>
        </div>
        <SidePanel />
      </div>
    </SidebarProvider>
  );
}
