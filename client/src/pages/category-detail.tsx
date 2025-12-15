import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import DrillCard from "@/components/DrillCard";
import BottomNavigation from "@/components/BottomNavigation";
import type { TrainingCategory, TrainingDrill } from "@shared/schema";

interface CategoryDetailProps {
  categoryId: string;
}

export default function CategoryDetail({ categoryId }: CategoryDetailProps) {
  const [, setLocation] = useLocation();

  const { data: category, isLoading: categoryLoading } = useQuery<TrainingCategory>({
    queryKey: ["/api/training-categories", categoryId],
  });

  const { data: drills, isLoading: drillsLoading } = useQuery<TrainingDrill[]>({
    queryKey: ["/api/training-categories", categoryId, "drills"],
  });

  const handleBack = () => {
    setLocation("/");
  };

  const handleDrillClick = (drillId: string, drillName: string) => {
    setLocation(`/drill/${drillId}?name=${encodeURIComponent(drillName)}`);
  };

  const groupedDrills = drills?.reduce((acc, drill) => {
    const subcategory = drill.subcategory || "기타";
    if (!acc[subcategory]) {
      acc[subcategory] = [];
    }
    acc[subcategory].push(drill);
    return acc;
  }, {} as Record<string, TrainingDrill[]>);

  const subcategoryOrder = [
    "골밑 & 레이업",
    "폼 슈팅",
    "스팟 슈팅 & 미드레인지",
    "무빙 & 드리블 슈팅",
    "자유투",
    "기초",
    "응용",
    "기타",
  ];

  const sortedSubcategories = groupedDrills
    ? Object.keys(groupedDrills).sort((a, b) => {
        const indexA = subcategoryOrder.indexOf(a);
        const indexB = subcategoryOrder.indexOf(b);
        if (indexA === -1 && indexB === -1) return 0;
        if (indexA === -1) return 1;
        if (indexB === -1) return -1;
        return indexA - indexB;
      })
    : [];

  const isLoading = categoryLoading || drillsLoading;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header 
        className="sticky top-0 z-50 flex items-center gap-3 px-4 py-3 bg-background border-b border-border"
        data-testid="header-category-detail"
      >
        <Button 
          size="icon" 
          variant="ghost" 
          onClick={handleBack}
          data-testid="button-back"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 
          className="text-xl font-bold text-foreground"
          data-testid="text-category-title"
        >
          {category?.title || "로딩 중..."}
        </h1>
      </header>

      <main className="flex-1 overflow-y-auto pb-24">
        <div className="px-4 py-4">
          {isLoading ? (
            <div className="flex flex-col gap-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div 
                  key={i}
                  className="w-full h-20 rounded-lg bg-muted animate-pulse"
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {sortedSubcategories.map((subcategory, index) => (
                <div key={subcategory}>
                  <h2 
                    className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2"
                    data-testid={`text-subcategory-${index + 1}`}
                  >
                    <span className="text-primary font-bold">{index + 1}.</span>
                    {subcategory}
                  </h2>
                  <div className="flex flex-col gap-2">
                    {groupedDrills?.[subcategory]?.map((drill) => (
                      <DrillCard
                        key={drill.id}
                        name={drill.name}
                        description={drill.description}
                        difficulty={drill.difficulty}
                        duration={drill.duration}
                        onClick={() => handleDrillClick(drill.id, drill.name)}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <BottomNavigation activeTab="training" />
    </div>
  );
}
