import { ChevronRight } from "lucide-react";

interface TrainingCardProps {
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  onClick?: () => void;
}

export default function TrainingCard({
  title,
  subtitle,
  imageSrc,
  imageAlt,
  onClick,
}: TrainingCardProps) {
  return (
    <div
      className="relative w-full overflow-hidden rounded-lg cursor-pointer hover-elevate active-elevate-2"
      style={{
        background: "linear-gradient(135deg, #A6302E 0%, #8B2725 50%, #6D1F1D 100%)",
        minHeight: "180px",
      }}
      onClick={onClick}
      data-testid={`card-training-${title.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="relative flex items-stretch h-full min-h-[180px]">
        <div className="flex flex-col justify-between p-5 flex-1 z-10">
          <div>
            <h2 
              className="text-3xl font-extrabold text-white tracking-tight leading-tight mb-1"
              data-testid={`text-card-title-${title.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {title}
            </h2>
            <p 
              className="text-base text-white/80 font-normal"
              data-testid={`text-card-subtitle-${title.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {subtitle}
            </p>
          </div>
          
          <button 
            className="flex items-center gap-2 text-sm text-white/90 font-medium mt-4 group"
            data-testid={`button-bundle-${title.toLowerCase().replace(/\s+/g, "-")}`}
          >
            <span className="flex items-center justify-center w-6 h-6 rounded-full border border-white/40">
              <ChevronRight className="w-4 h-4" />
            </span>
            <span>모든 루키 번들</span>
            <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        </div>
        
        <div className="absolute right-0 top-0 bottom-0 w-[55%] flex items-end justify-end">
          <img
            src={imageSrc}
            alt={imageAlt}
            className="h-[120%] w-auto object-contain object-bottom -mb-4 -mr-2"
            style={{ 
              filter: "drop-shadow(0 4px 20px rgba(0,0,0,0.3))",
              maxHeight: "220px"
            }}
            data-testid={`img-player-${title.toLowerCase().replace(/\s+/g, "-")}`}
          />
        </div>
      </div>
    </div>
  );
}
