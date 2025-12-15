import { ChevronRight, ChevronDown, Shield, Trophy, Coins, Target, Crosshair, Zap, Circle, Award } from "lucide-react";
import BottomNavigation from "@/components/BottomNavigation";
import PageHeader from "@/components/PageHeader";
import { Card } from "@/components/ui/card";

interface StatItem {
  value: string;
  label: string;
}

interface SkillItem {
  icon: typeof Shield;
  name: string;
  value: number;
}

interface CollectionItem {
  icon: typeof Shield;
  iconColor: string;
  iconBg: string;
  value: string;
  label: string;
}

const stats: StatItem[] = [
  { value: "0분", label: "민첩성" },
  { value: "0", label: "드리블" },
  { value: "0", label: "슛" },
  { value: "0%", label: "자유투" },
  { value: "0%", label: "3점슛" },
];

const skills: SkillItem[] = [
  { icon: Circle, name: "볼 핸들링", value: 0 },
  { icon: Target, name: "자유투", value: 0 },
  { icon: Zap, name: "민첩성", value: 0 },
  { icon: Crosshair, name: "중거리 슛", value: 0 },
  { icon: Award, name: "마무리", value: 0 },
  { icon: Target, name: "3점슛", value: 0 },
];

const collections: CollectionItem[] = [
  { icon: Shield, iconColor: "text-orange-500", iconBg: "bg-orange-100 dark:bg-orange-900/30", value: "0/140", label: "배지" },
  { icon: Trophy, iconColor: "text-yellow-500", iconBg: "bg-yellow-100 dark:bg-yellow-900/30", value: "0", label: "트로피" },
  { icon: Coins, iconColor: "text-amber-600", iconBg: "bg-amber-100 dark:bg-amber-900/30", value: "0", label: "코인" },
];

export default function Profile() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <main className="flex-1 overflow-y-auto pb-24">
        <div className="px-4 py-6">
          <div className="flex items-center justify-between mb-2">
            <h1 
              className="text-2xl font-bold text-foreground"
              data-testid="text-activity-header"
            >
              전체 활동량
            </h1>
            <button 
              className="flex items-center gap-1 text-muted-foreground text-sm"
              data-testid="button-recent-activity"
            >
              <span>최근 활동</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          
          <button 
            className="flex items-center gap-1 text-muted-foreground text-sm mb-4"
            data-testid="button-time-filter"
          >
            <span>전체 시간</span>
            <ChevronDown className="w-4 h-4" />
          </button>

          <Card className="p-4 mb-6" data-testid="card-stats">
            <div className="grid grid-cols-3 gap-4 mb-4">
              {stats.slice(0, 3).map((stat, index) => (
                <div key={index} className="text-center">
                  <div 
                    className="text-xl font-bold text-foreground"
                    data-testid={`text-stat-value-${index}`}
                  >
                    {stat.value}
                  </div>
                  <div 
                    className="text-xs text-muted-foreground"
                    data-testid={`text-stat-label-${index}`}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center">
              <div className="grid grid-cols-2 gap-4 flex-1">
                {stats.slice(3, 5).map((stat, index) => (
                  <div key={index} className="text-center">
                    <div 
                      className="text-xl font-bold text-foreground"
                      data-testid={`text-stat-value-${index + 3}`}
                    >
                      {stat.value}
                    </div>
                    <div 
                      className="text-xs text-muted-foreground"
                      data-testid={`text-stat-label-${index + 3}`}
                    >
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-center w-24">
                <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center">
                  <div className="grid grid-cols-2 gap-0.5">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="w-6 h-6 bg-muted-foreground/20 rounded-sm" />
                    ))}
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground ml-1" />
              </div>
            </div>
          </Card>

          <div className="flex items-center justify-between mb-4">
            <h2 
              className="text-xl font-bold text-foreground"
              data-testid="text-skills-header"
            >
              기술 등급
            </h2>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </div>

          <Card className="p-4 mb-6" data-testid="card-skills">
            <div className="grid grid-cols-2 gap-y-4">
              {skills.map((skill, index) => {
                const Icon = skill.icon;
                return (
                  <div 
                    key={index} 
                    className="flex items-center gap-3"
                    data-testid={`skill-item-${index}`}
                  >
                    <Icon className="w-5 h-5 text-muted-foreground" />
                    <span className="text-sm text-foreground flex-1">{skill.name}</span>
                    <span className="text-sm font-semibold text-foreground pr-4">{skill.value}</span>
                  </div>
                );
              })}
            </div>
          </Card>

          <h2 
            className="text-xl font-bold text-foreground mb-4"
            data-testid="text-collections-header"
          >
            수집품
          </h2>

          <Card className="p-4" data-testid="card-collections">
            <div className="grid grid-cols-3 gap-4">
              {collections.map((item, index) => {
                const Icon = item.icon;
                return (
                  <button 
                    key={index}
                    className="flex flex-col items-center gap-2 hover-elevate active-elevate-2 p-2 rounded-lg"
                    data-testid={`button-collection-${index}`}
                  >
                    <div className={`w-12 h-12 ${item.iconBg} rounded-lg flex items-center justify-center`}>
                      <Icon className={`w-6 h-6 ${item.iconColor}`} />
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-foreground">{item.value}</div>
                      <div className="flex items-center gap-0.5 text-xs text-muted-foreground">
                        <span>{item.label}</span>
                        <ChevronRight className="w-3 h-3" />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </Card>
        </div>
      </main>

      <BottomNavigation activeTab="profile" />
    </div>
  );
}
