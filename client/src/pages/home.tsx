import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import TrainingCard from "@/components/TrainingCard";
import BottomNavigation from "@/components/BottomNavigation";
import type { TrainingCategory } from "@shared/schema";

import powerDribbleImg from "@assets/generated_images/basketball_player_power_dribble.png";
import freeThrowImg from "@assets/generated_images/basketball_player_free_throw.png";
import crossoverImg from "@assets/generated_images/basketball_player_crossover_dribble.png";
import chestPassImg from "@assets/generated_images/basketball_player_chest_pass.png";
import defenseImg from "@assets/generated_images/basketball_player_defensive_stance.png";

const imageMap: Record<string, string> = {
  power_dribble: powerDribbleImg,
  free_throw: freeThrowImg,
  crossover: crossoverImg,
  chest_pass: chestPassImg,
  defense: defenseImg,
};

export default function Home() {
  const [activeTab, setActiveTab] = useState("training");
  const [, setLocation] = useLocation();

  const { data: categories, isLoading } = useQuery<TrainingCategory[]>({
    queryKey: ["/api/training-categories"],
  });

  const handleCardClick = (cardId: string) => {
    setLocation(`/category/${cardId}`);
  };

  const handleSettingsClick = () => {
    console.log("Settings clicked");
  };

  const handleDownloadClick = () => {
    console.log("Download clicked");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header 
        onSettingsClick={handleSettingsClick}
        onDownloadClick={handleDownloadClick}
      />
      
      <main className="flex-1 overflow-y-auto pb-24">
        <div className="px-4 py-4">
          <h2 
            className="text-lg font-semibold text-foreground mb-4"
            data-testid="text-section-title"
          >
            모든 루키 번들
          </h2>
          
          {isLoading ? (
            <div className="flex flex-col gap-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div 
                  key={i}
                  className="w-full h-[180px] rounded-lg bg-muted animate-pulse"
                  data-testid={`skeleton-card-${i}`}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {categories?.map((category) => (
                <TrainingCard
                  key={category.id}
                  title={category.title}
                  subtitle={category.subtitle}
                  imageSrc={imageMap[category.imageKey] || powerDribbleImg}
                  imageAlt={category.title}
                  onClick={() => handleCardClick(category.id)}
                />
              ))}
            </div>
          )}
        </div>
      </main>
      
      <BottomNavigation 
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
    </div>
  );
}
