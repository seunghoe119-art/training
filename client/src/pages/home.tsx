import { useState } from "react";
import Header from "@/components/Header";
import TrainingCard from "@/components/TrainingCard";
import BottomNavigation from "@/components/BottomNavigation";

import powerDribbleImg from "@assets/generated_images/basketball_player_power_dribble.png";
import freeThrowImg from "@assets/generated_images/basketball_player_free_throw.png";
import crossoverImg from "@assets/generated_images/basketball_player_crossover_dribble.png";
import chestPassImg from "@assets/generated_images/basketball_player_chest_pass.png";
import defenseImg from "@assets/generated_images/basketball_player_defensive_stance.png";

const trainingCards = [
  {
    id: "ball-handling",
    title: "볼 핸들링",
    subtitle: "파워 드리블 (한 손)",
    imageSrc: powerDribbleImg,
    imageAlt: "Power dribble technique",
  },
  {
    id: "shooting",
    title: "슈팅",
    subtitle: "자유투",
    imageSrc: freeThrowImg,
    imageAlt: "Free throw technique",
  },
  {
    id: "dribble",
    title: "드리블",
    subtitle: "파워 드리블 크로스오버",
    imageSrc: crossoverImg,
    imageAlt: "Crossover dribble technique",
  },
  {
    id: "pass",
    title: "패스",
    subtitle: "체스트 패스",
    imageSrc: chestPassImg,
    imageAlt: "Chest pass technique",
  },
  {
    id: "defense",
    title: "수비",
    subtitle: "맨투맨 수비",
    imageSrc: defenseImg,
    imageAlt: "Man-to-man defense",
  },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState("training");

  const handleCardClick = (cardId: string) => {
    console.log(`Training card clicked: ${cardId}`);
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
          
          <div className="flex flex-col gap-4">
            {trainingCards.map((card) => (
              <TrainingCard
                key={card.id}
                title={card.title}
                subtitle={card.subtitle}
                imageSrc={card.imageSrc}
                imageAlt={card.imageAlt}
                onClick={() => handleCardClick(card.id)}
              />
            ))}
          </div>
        </div>
      </main>
      
      <BottomNavigation 
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
    </div>
  );
}
