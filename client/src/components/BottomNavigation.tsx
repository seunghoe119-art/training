import { ClipboardCheck, IdCard, Map, Store } from "lucide-react";
import { useState } from "react";

interface NavItem {
  id: string;
  icon: typeof ClipboardCheck;
  label: string;
}

const navItems: NavItem[] = [
  { id: "training", icon: ClipboardCheck, label: "트레이닝" },
  { id: "profile", icon: IdCard, label: "프로필" },
  { id: "tactics", icon: Map, label: "전술" },
  { id: "store", icon: Store, label: "상점" },
];

interface BottomNavigationProps {
  activeTab?: string;
  onTabChange?: (tabId: string) => void;
}

export default function BottomNavigation({
  activeTab = "training",
  onTabChange,
}: BottomNavigationProps) {
  const [internalActive, setInternalActive] = useState(activeTab);
  
  const currentTab = onTabChange ? activeTab : internalActive;
  
  const handleTabClick = (tabId: string) => {
    if (onTabChange) {
      onTabChange(tabId);
    } else {
      setInternalActive(tabId);
    }
  };

  return (
    <nav 
      className="fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 safe-area-inset-bottom"
      data-testid="nav-bottom"
    >
      <div className="flex items-center justify-around py-2 pb-safe">
        {navItems.map((item) => {
          const isActive = currentTab === item.id;
          const Icon = item.icon;
          
          return (
            <button
              key={item.id}
              className={`flex flex-col items-center justify-center min-w-[64px] py-2 px-3 rounded-lg transition-colors ${
                isActive 
                  ? "text-primary" 
                  : "text-zinc-400 dark:text-zinc-500"
              }`}
              onClick={() => handleTabClick(item.id)}
              data-testid={`button-nav-${item.id}`}
            >
              <div className={`p-2 rounded-xl ${isActive ? "bg-primary/10" : ""}`}>
                <Icon 
                  className={`w-6 h-6 ${isActive ? "stroke-[2.5px]" : "stroke-[1.5px]"}`} 
                />
              </div>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
