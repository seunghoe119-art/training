// Drill count API functions - using backend instead of direct Supabase
export async function getTodayDrillCount(drillId: string): Promise<number> {
  const today = new Date().toISOString().split('T')[0];
  const response = await fetch(`/api/drill-counts/${drillId}?date=${today}`);
  if (!response.ok) return 0;
  const data = await response.json();
  return data.count || 0;
}

export async function updateDrillCount(drillId: string, count: number): Promise<void> {
  const today = new Date().toISOString().split('T')[0];
  await fetch(`/api/drill-counts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ drillId, count, date: today }),
  });
}
