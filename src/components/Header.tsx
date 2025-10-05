"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Map, Download, User, Search, Loader2, PenSquare, Satellite, MoreVertical } from "lucide-react";
import { Input } from "@/components/ui/input";
import { getCityCoordinates } from "@/ai/flows/get-city-coordinates";
import { useAppContext } from "@/context/AppContext";
import { useToast } from "@/hooks/use-toast";
import { SidebarTrigger } from "@/components/ui/sidebar";


export default function Header() {
  const { setCityCoordinates, isDrawing, setDrawing } = useAppContext();
  const [searchQuery, setSearchQuery] = useState("New York");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery?.trim()) return;

    setIsLoading(true);
    try {
      const result = await getCityCoordinates({ city: searchQuery.trim() });
      if (result && result.latitude && result.longitude) {
        setCityCoordinates({ lat: result.latitude, lng: result.longitude });
      } else {
        throw new Error("No coordinates returned");
      }
    } catch (error) {
      console.error("Failed to fetch city coordinates:", error);
      toast({
        variant: "destructive",
        title: "Search Failed",
        description: "Could not find coordinates for the specified city.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleExport = () => {
    toast({
      title: "Export not configured",
      description: "This feature is not yet implemented.",
    });
  };

  return (
    <header className="flex h-16 w-full items-center justify-between border-b border-border bg-background/80 backdrop-blur-sm px-4 md:px-6 z-20 shrink-0">
      <div className="flex items-center gap-2">
        <SidebarTrigger aria-label="Toggle sidebar" />
        <div className="hidden md:flex items-baseline gap-2">
          <h1 className="text-xl font-bold tracking-tight font-headline">City Insights</h1>
          <p className="text-sm text-muted-foreground">London, UK • 2.5km radius</p>
        </div>
      </div>

      <div className="flex flex-1 items-center justify-center gap-4 px-8">
        <form onSubmit={handleSearch} className="w-full max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search city..."
              className="w-full pl-10 h-10 bg-muted/50 border-transparent focus:bg-background focus:border-border"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search city"
            />
             {isLoading && <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 animate-spin text-muted-foreground" />}
          </div>
        </form>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground">
            <Satellite className="h-4 w-4 text-primary" />
            <span>Sentinel-2 • 15m ago</span>
        </div>

        <Button
          variant={isDrawing ? "default" : "outline"}
          size="sm"
          onClick={() => setDrawing(!isDrawing)}
          aria-pressed={isDrawing}
          aria-label={isDrawing ? "Stop drawing" : "Start drawing"}
          className="h-9"
        >
          <PenSquare className="mr-0 md:mr-2 h-4 w-4" />
          <span className="hidden md:inline">{isDrawing ? "Drawing..." : "Analyze Area"}</span>
        </Button>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <MoreVertical className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={handleExport}>
              <Download className="mr-2 h-4 w-4" />
              <span>Export Visual (PNG)</span>
            </DropdownMenuItem>
             <DropdownMenuItem onClick={handleExport}>
              <Download className="mr-2 h-4 w-4" />
              <span>Export Data (GeoJSON)</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-9 w-9 rounded-full">
              <Avatar className="h-9 w-9 border-2 border-border">
                <AvatarImage src="https://i.pravatar.cc/150?u=planner" alt="Planner avatar" />
                <AvatarFallback>UP</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">Ada Lovelace</p>
                <p className="text-xs leading-none text-muted-foreground">planner@city.gov</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              <span>Profile</span>
            </DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Log out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
