// Format date as local YYYY-MM-DD to avoid UTC timezone issues
function formatLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// Drill count API functions - using backend instead of direct Supabase
export async function getTodayDrillCount(drillId: string): Promise<number> {
  const today = formatLocalDate(new Date());
  const response = await fetch(`/api/drill-counts/${drillId}?date=${today}`);
  if (!response.ok) return 0;
  const data = await response.json();
  return data.count || 0;
}

export async function updateDrillCount(drillId: string, count: number): Promise<void> {
  const today = formatLocalDate(new Date());
  await fetch(`/api/drill-counts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ drillId, count, date: today }),
  });
}
