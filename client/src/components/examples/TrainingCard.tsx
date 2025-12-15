import TrainingCard from "../TrainingCard";
import playerImage from "@assets/generated_images/basketball_player_power_dribble.png";

export default function TrainingCardExample() {
  return (
    <div className="p-4 bg-background">
      <TrainingCard
        title="볼 핸들링"
        subtitle="파워 드리블 (한 손)"
        imageSrc={playerImage}
        imageAlt="Power dribble"
        onClick={() => console.log("Card clicked")}
      />
    </div>
  );
}
