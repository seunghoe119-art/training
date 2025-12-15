import { ClipboardCheck, IdCard, Calendar, Store } from "lucide-react";
import { Link, useLocation } from "wouter";

interface NavItem {
  id: string;
  icon: typeof ClipboardCheck;
  label: string;
  path: string;
}

const navItems: NavItem[] = [
  { id: "training", icon: ClipboardCheck, label: "트레이닝", path: "/" },
  { id: "profile", icon: IdCard, label: "프로필", path: "/profile" },
  { id: "calendar", icon: Calendar, label: "달력", path: "/calendar" },
  { id: "store", icon: Store, label: "상점", path: "/store" },
];

interface BottomNavigationProps {
  activeTab?: string;
}

export default function BottomNavigation({
  activeTab,
}: BottomNavigationProps) {
  const [location] = useLocation();
  
  const getCurrentTab = () => {
    if (activeTab) return activeTab;
    if (location === "/" || location.startsWith("/category")) return "training";
    if (location === "/profile") return "profile";
    if (location === "/calendar") return "calendar";
    if (location === "/store") return "store";
    return "training";
  };
  
  const currentTab = getCurrentTab();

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
            <Link
              key={item.id}
              href={item.path}
              className={`flex flex-col items-center justify-center min-w-[64px] py-2 px-3 rounded-lg transition-colors ${
                isActive 
                  ? "text-primary" 
                  : "text-zinc-400 dark:text-zinc-500"
              }`}
              data-testid={`button-nav-${item.id}`}
            >
              <div className={`p-2 rounded-xl ${isActive ? "bg-primary/10" : ""}`}>
                <Icon 
                  className={`w-6 h-6 ${isActive ? "stroke-[2.5px]" : "stroke-[1.5px]"}`} 
                />
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
