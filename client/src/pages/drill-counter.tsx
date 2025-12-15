import { useState, useEffect, useCallback } from "react";
import { ArrowLeft, Timer, X, RotateCcw, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getTodayDrillCount, updateDrillCount } from "@/lib/supabase";
import { useToast } from "@/hooks/use-toast";

interface DrillCounterProps {
  drillId: string;
  drillName?: string;
}

export default function DrillCounter({ drillId, drillName }: DrillCounterProps) {
  const [count, setCount] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isRunning, setIsRunning] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  const fetchTodayCount = useCallback(async () => {
    try {
      const todayCount = await getTodayDrillCount(drillId);
      setCount(todayCount);
    } catch (err) {
      console.error('Failed to fetch count:', err);
    } finally {
      setIsLoading(false);
    }
  }, [drillId]);

  const saveCount = useCallback(async (newCount: number) => {
    try {
      await updateDrillCount(drillId, newCount);
    } catch (err) {
      console.error('Failed to save count:', err);
    }
  }, [drillId]);

  useEffect(() => {
    fetchTodayCount();
  }, [fetchTodayCount]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning) {
      interval = setInterval(() => {
        setDuration(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const handleCountTap = async () => {
    const newCount = count + 1;
    setCount(newCount);
    await saveCount(newCount);
  };

  const handleEnd = () => {
    setIsRunning(false);
    window.history.back();
  };

  const handleRest = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = async () => {
    setCount(0);
    setDuration(0);
    await saveCount(0);
    toast({
      title: "초기화 완료",
      description: "카운트가 0으로 초기화되었습니다.",
    });
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await saveCount(count);
      toast({
        title: "저장 완료",
        description: `${count}회가 저장되었습니다. 자정(00:00)까지 유지됩니다.`,
      });
    } catch (err) {
      toast({
        title: "저장 실패",
        description: "다시 시도해주세요.",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const formatDuration = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
        <div className="text-white text-xl">로딩 중...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-blue-900 to-slate-900 flex flex-col relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 border-2 border-white/20 rounded-lg" />
        <div className="absolute top-20 right-10 w-24 h-24 border-2 border-white/20 rounded-full" />
        <div className="absolute bottom-40 left-20 w-16 h-16 border-2 border-white/20" />
      </div>

      <header className="flex items-center justify-between p-4 relative z-10">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={() => window.history.back()}
          className="text-white"
          data-testid="button-back"
        >
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <div className="text-center flex-1">
          <h1 
            className="text-lg font-semibold text-white truncate px-4"
            data-testid="text-drill-name"
          >
            {drillName || "드릴 카운터"}
          </h1>
        </div>
        <div className="w-9" />
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 relative z-10">
        <button
          onClick={handleCountTap}
          className="relative w-64 h-64 flex items-center justify-center mb-8 active:scale-95 transition-transform"
          data-testid="button-count-tap"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-red-500 via-blue-600 to-red-700 p-2">
            <div className="w-full h-full rounded-full bg-slate-900/90 flex items-center justify-center">
              <span 
                className="text-8xl font-bold text-white"
                data-testid="text-count-value"
              >
                {count}
              </span>
            </div>
          </div>
          <svg className="absolute inset-0 w-full h-full -rotate-90">
            <circle
              cx="50%"
              cy="50%"
              r="48%"
              fill="none"
              stroke="url(#gradient)"
              strokeWidth="8"
              strokeLinecap="round"
              className="opacity-80"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="50%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#ef4444" />
              </linearGradient>
            </defs>
          </svg>
        </button>

        <div className="text-center mb-8">
          <div 
            className="text-4xl font-bold text-white mb-1 font-mono"
            data-testid="text-duration"
          >
            {formatDuration(duration)}
          </div>
          <div className="text-sm text-white/60">Duration</div>
        </div>

        <div className="grid grid-cols-3 gap-8 mb-10 w-full max-w-xs">
          <div className="text-center">
            <div className="text-3xl font-bold text-white" data-testid="text-set-value">1</div>
            <div className="text-xs text-white/60 uppercase tracking-wide">SET</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white" data-testid="text-reps-value">{count}</div>
            <div className="text-xs text-white/60 uppercase tracking-wide">TOTAL REPS</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white" data-testid="text-cal-value">0</div>
            <div className="text-xs text-white/60 uppercase tracking-wide">CAL</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            className="flex items-center gap-2 px-6 py-3 bg-transparent border-white/30 text-white"
            onClick={handleRest}
            data-testid="button-rest"
          >
            <Timer className="w-5 h-5" />
            <span>{isRunning ? "Rest" : "Resume"}</span>
          </Button>
          <Button
            variant="outline"
            className="flex items-center gap-2 px-6 py-3 bg-transparent border-white/30 text-white"
            onClick={handleEnd}
            data-testid="button-end"
          >
            <X className="w-5 h-5" />
            <span>End</span>
          </Button>
          <Button
            variant="outline"
            className="flex items-center gap-2 px-6 py-3 bg-transparent border-white/30 text-white"
            onClick={handleReset}
            data-testid="button-reset"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Reset</span>
          </Button>
          <Button
            variant="outline"
            className="flex items-center gap-2 px-6 py-3 bg-transparent border-white/30 text-white"
            onClick={handleSave}
            disabled={isSaving}
            data-testid="button-save"
          >
            <Save className="w-5 h-5" />
            <span>{isSaving ? "저장 중..." : "Save"}</span>
          </Button>
        </div>
      </main>
    </div>
  );
}
