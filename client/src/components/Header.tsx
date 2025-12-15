import { Settings, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  title?: string;
  onSettingsClick?: () => void;
  onDownloadClick?: () => void;
}

export default function Header({ 
  title = "WADE", 
  onSettingsClick, 
  onDownloadClick 
}: HeaderProps) {
  return (
    <header 
      className="sticky top-0 z-50 flex items-center justify-between px-4 py-3 bg-background border-b border-border"
      data-testid="header"
    >
      <Button 
        size="icon" 
        variant="ghost" 
        onClick={onSettingsClick}
        data-testid="button-settings"
      >
        <Settings className="w-5 h-5 text-muted-foreground" />
      </Button>
      
      <h1 
        className="text-xl font-bold tracking-widest text-foreground"
        data-testid="text-app-title"
      >
        {title}
      </h1>
      
      <Button 
        size="icon" 
        variant="ghost" 
        onClick={onDownloadClick}
        data-testid="button-download"
      >
        <Download className="w-5 h-5 text-muted-foreground" />
      </Button>
    </header>
  );
}
