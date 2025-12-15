import BottomNavigation from "../BottomNavigation";

export default function BottomNavigationExample() {
  return (
    <div className="fixed bottom-0 left-0 right-0">
      <BottomNavigation 
        activeTab="training"
        onTabChange={(tab) => console.log("Tab changed:", tab)}
      />
    </div>
  );
}
