import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Calendar as CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Card } from "@/components/ui/card";
import BottomNavigation from "@/components/BottomNavigation";
import PageHeader from "@/components/PageHeader";

interface DrillRecord {
  drillId: string;
  drillName: string;
  count: number;
  category: string;
  categoryId: string;
}

const getCategoryColor = (categoryId: string) => {
  switch (categoryId) {
    case 'ball-handling':
      return { bg: 'bg-orange-500/20 dark:bg-orange-500/30', border: 'border-l-4 border-l-orange-500', text: 'text-orange-600 dark:text-orange-400' };
    case 'shooting':
      return { bg: 'bg-red-500/20 dark:bg-red-500/30', border: 'border-l-4 border-l-red-500', text: 'text-red-600 dark:text-red-400' };
    case 'dribble':
      return { bg: 'bg-blue-500/20 dark:bg-blue-500/30', border: 'border-l-4 border-l-blue-500', text: 'text-blue-600 dark:text-blue-400' };
    case 'pass':
      return { bg: 'bg-green-500/20 dark:bg-green-500/30', border: 'border-l-4 border-l-green-500', text: 'text-green-600 dark:text-green-400' };
    case 'defense':
      return { bg: 'bg-purple-500/20 dark:bg-purple-500/30', border: 'border-l-4 border-l-purple-500', text: 'text-purple-600 dark:text-purple-400' };
    default:
      return { bg: 'bg-muted', border: '', text: 'text-muted-foreground' };
  }
};

function formatLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function CalendarPage() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  const formattedDate = formatLocalDate(selectedDate);

  const { data: drillRecords, isLoading } = useQuery<DrillRecord[]>({
    queryKey: [`/api/drill-counts/by-date?date=${formattedDate}`],
  });

  const formatDateKorean = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const weekdays = ['일', '월', '화', '수', '목', '금', '토'];
    const weekday = weekdays[date.getDay()];
    return `${year}년 ${month}월 ${day}일 (${weekday})`;
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <PageHeader title="훈련 달력" showBackButton={false} />
      
      <main className="flex-1 overflow-y-auto pb-24">
        <div className="px-4 py-4">
          <Card className="p-4 mb-4" data-testid="card-calendar">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={(date) => date && setSelectedDate(date)}
              className="rounded-md w-full"
              data-testid="calendar-picker"
            />
          </Card>

          <div className="mb-3">
            <h2 
              className="text-lg font-bold text-foreground flex items-center gap-2"
              data-testid="text-selected-date"
            >
              <CalendarIcon className="w-5 h-5" />
              {formatDateKorean(selectedDate)}
            </h2>
          </div>

          {isLoading ? (
            <div className="flex flex-col gap-3">
              {[1, 2, 3].map((i) => (
                <div 
                  key={i}
                  className="w-full h-16 rounded-lg bg-muted animate-pulse"
                />
              ))}
            </div>
          ) : drillRecords && drillRecords.length > 0 ? (
            <div className="flex flex-col gap-3">
              {drillRecords.map((record, index) => {
                const colors = getCategoryColor(record.categoryId);
                return (
                  <div 
                    key={`${record.drillId}-${index}`}
                    className={`p-4 rounded-md ${colors.bg} ${colors.border}`}
                    data-testid={`card-drill-record-${index}`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <h3 
                          className="font-semibold text-foreground truncate"
                          data-testid={`text-drill-name-${index}`}
                        >
                          {record.drillName}
                        </h3>
                        <p className={`text-sm ${colors.text}`}>
                          {record.category}
                        </p>
                      </div>
                      <div 
                        className={`text-2xl font-bold ${colors.text} flex-shrink-0`}
                        data-testid={`text-drill-count-${index}`}
                      >
                        {record.count}회
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <Card className="p-8 text-center" data-testid="card-empty-state">
              <CalendarIcon className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
              <p className="text-muted-foreground">
                이 날짜에 기록된 훈련이 없습니다
              </p>
            </Card>
          )}
        </div>
      </main>

      <BottomNavigation activeTab="calendar" />
    </div>
  );
}
