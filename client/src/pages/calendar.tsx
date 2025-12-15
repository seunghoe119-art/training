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
}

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
              {drillRecords.map((record, index) => (
                <Card 
                  key={`${record.drillId}-${index}`}
                  className="p-4"
                  data-testid={`card-drill-record-${index}`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 
                        className="font-semibold text-foreground"
                        data-testid={`text-drill-name-${index}`}
                      >
                        {record.drillName}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {record.category}
                      </p>
                    </div>
                    <div 
                      className="text-2xl font-bold text-primary"
                      data-testid={`text-drill-count-${index}`}
                    >
                      {record.count}회
                    </div>
                  </div>
                </Card>
              ))}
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
