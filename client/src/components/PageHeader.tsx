import { ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";

interface PageHeaderProps {
  title: string;
  showBackButton?: boolean;
  rightElement?: React.ReactNode;
  className?: string;
  variant?: "default" | "transparent";
}

export default function PageHeader({
  title,
  showBackButton = true,
  rightElement,
  className = "",
  variant = "default",
}: PageHeaderProps) {
  const [, setLocation] = useLocation();

  const handleBack = () => {
    window.history.back();
  };

  const bgClass = variant === "transparent" 
    ? "bg-transparent" 
    : "bg-background border-b border-border";

  const textClass = variant === "transparent"
    ? "text-white"
    : "text-foreground";

  return (
    <header 
      className={`sticky top-0 z-50 flex items-center gap-3 px-4 py-3 ${bgClass} ${className}`}
      data-testid="header-page"
    >
      {showBackButton && (
        <Button 
          size="icon" 
          variant="ghost" 
          onClick={handleBack}
          className={variant === "transparent" ? "text-white" : ""}
          data-testid="button-back"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
      )}
      <h1 
        className={`text-xl font-bold ${textClass} flex-1 ${!showBackButton ? "" : ""}`}
        data-testid="text-page-title"
      >
        {title}
      </h1>
      {rightElement && (
        <div className="flex items-center">
          {rightElement}
        </div>
      )}
      {!rightElement && showBackButton && (
        <div className="w-9" />
      )}
    </header>
  );
}
