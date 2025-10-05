"use client";

import React from "react";
import {
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarTrigger,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import {
  Layers,
  LayoutGrid,
  Droplet,
  Thermometer,
  Cloud,
  Mountain,
  AlertTriangle,
  Lightbulb,
  Users,
  Bot,
  BookOpen,
  Map,
} from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { getLLMPromptExample } from "@/ai/flows/provide-llm-prompt-example";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ScrollArea } from "./ui/scroll-area";
import { Badge } from "./ui/badge";
import { useUIStore } from "@/stores/uiStores";

const layers = [
  { id: "ndvi", name: "NDVI", icon: LayoutGrid, description: "Normalized Difference Vegetation Index" },
  { id: "lst", name: "Land Surface Temp", icon: Thermometer, description: "Land Surface Temperature" },
  { id: "aod", name: "Aerosol Depth", icon: Cloud, description: "Aerosol Optical Depth (Air Quality)" },
  { id: "water", name: "Water Occurrence", icon: Droplet, description: "Permanent and seasonal water bodies" },
  { id: "elevation", name: "Elevation", icon: Mountain, description: "Digital Elevation Model" },
];

const indicators = [
  { id: "flood", name: "Flood Risk", icon: AlertTriangle },
  { id: "nightlight", name: "Nightlight Index", icon: Lightbulb },
  { id: "population", name: "Population Density", icon: Users },
];

const SectionHeader = ({ label }: { label: string }) => (
    <div className="px-3 py-2">
        <Badge variant="secondary" className="w-full justify-center">{label}</Badge>
    </div>
);


export default function AppSidebar() {
  const [promptExample, setPromptExample] = React.useState("");
  const [isPromptModalOpen, setPromptModalOpen] = React.useState(false);
  const activeLayers = useUIStore((s) => s.activeLayers);
  const toggleLayerGlobal = useUIStore((s) => s.toggleLayer);

  const handleShowPrompt = async () => {
    try {
      const prompt = await getLLMPromptExample();
      setPromptExample(prompt ?? "// no prompt available");
    } catch (err) {
      setPromptExample("// failed to load prompt example");
    }
    setPromptModalOpen(true);
  };

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
           <Map className="h-8 w-8 text-primary" />
           <span className="text-lg font-bold tracking-tight font-headline">City Insights</span>
        </div>
      </SidebarHeader>
      <ScrollArea className="flex-1">
        <SidebarContent className="p-2">
          
          <SectionHeader label="LAYER CONTROLS" />
          <SidebarMenu className="px-1 pb-2">
            {layers.map((layer) => {
              const Icon = layer.icon;
              const enabled = activeLayers.includes(layer.id);
              return (
                <SidebarMenuItem key={layer.id}>
                  <div className="flex w-full items-center justify-between gap-3 p-2 rounded-md hover:bg-accent">
                    <div className="flex items-center gap-3">
                      <Icon className="h-5 w-5 text-muted-foreground" />
                      <Label htmlFor={`switch-${layer.id}`} className="text-sm font-medium cursor-pointer">
                        {layer.name}
                      </Label>
                    </div>
                    <Switch
                      id={`switch-${layer.id}`}
                      checked={enabled}
                      onCheckedChange={() => toggleLayerGlobal(layer.id)}
                      aria-label={`Toggle ${layer.name}`}
                    />
                  </div>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>

          <Separator className="my-2" />
          
          <SectionHeader label="INDICATORS" />
          <SidebarMenu className="px-1 pb-2">
            {indicators.map((indicator) => {
              const Icon = indicator.icon;
              const enabled = activeLayers.includes(indicator.id);
              return (
                <SidebarMenuItem key={indicator.id}>
                   <div className="flex w-full items-center justify-between gap-3 p-2 rounded-md hover:bg-accent">
                    <div className="flex items-center gap-3">
                      <Icon className="h-5 w-5 text-muted-foreground" />
                      <Label htmlFor={`switch-${indicator.id}`} className="text-sm font-medium cursor-pointer">
                        {indicator.name}
                      </Label>
                    </div>
                    <Switch
                      id={`switch-${indicator.id}`}
                      checked={enabled}
                      onCheckedChange={() => toggleLayerGlobal(indicator.id)}
                      aria-label={`Toggle ${indicator.name}`}
                    />
                  </div>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>

          <Separator className="my-2" />
          
          <SectionHeader label="TOOLS" />
          <SidebarMenu className="px-1 pb-4">
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={handleShowPrompt}
                aria-haspopup="dialog"
                title="Show Prompt"
                className="w-full justify-start h-10"
              >
                <Bot className="h-5 w-5" />
                <span>AI Assistant</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton title="Documentation" className="w-full justify-start h-10">
                <BookOpen className="h-5 w-5" />
                <span>Documentation</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
      </ScrollArea>

      <SidebarFooter>
        <SidebarTrigger aria-label="Toggle sidebar" />
      </SidebarFooter>

      <Dialog
        open={isPromptModalOpen}
        onOpenChange={setPromptModalOpen}
        aria-label="LLM prompt example dialog"
      >
        <DialogContent id="llm-prompt-dialog" className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>AI Assistant Prompt</DialogTitle>
            <DialogDescription>
              This is the base prompt used to generate tile recommendations.
            </DialogDescription>
          </DialogHeader>
          <pre className="mt-4 w-full rounded-md bg-muted p-4 text-sm overflow-x-auto">
            <code className="font-mono text-[13px] text-muted-foreground">
              {promptExample || "// Loading prompt..."}
            </code>
          </pre>
        </DialogContent>
      </Dialog>
    </>
  );
}
