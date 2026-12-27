export type Mode = 'focus' | 'short' | 'long';
export type Session = { id: string; completedAt: number; minutes: number; intention: string };
export type Timer = { mode: Mode; duration: number; remaining: number; deadline: number | null };
export const durations: Record<Mode, number> = { focus:25, short:5, long:15 };
export const minutes = (n: number) => Math.max(1, Math.min(180, Math.round(n || 25)));
export function freshTimer(mode: Mode, duration = durations[mode]): Timer { return {mode, duration, remaining:duration*60, deadline:null}; }
export function remainingAt(timer: Timer, now: number) { return timer.deadline === null ? timer.remaining : Math.max(0, Math.ceil((timer.deadline-now)/1000)); }
export function startTimer(timer: Timer, now: number): Timer { return {...timer, deadline: now + timer.remaining*1000}; }
export function pauseTimer(timer: Timer, now: number): Timer { return {...timer, remaining:remainingAt(timer,now),deadline:null}; }
export function formatTime(seconds: number) { return `${Math.floor(seconds/60).toString().padStart(2,'0')}:${(seconds%60).toString().padStart(2,'0')}`; }
export function localDay(ts: number) { const d=new Date(ts); return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`; }
export function stats(history: Session[], now=Date.now()) { const day=localDay(now); const today=history.filter(s=>localDay(s.completedAt)===day); const days=new Set(history.map(s=>localDay(s.completedAt))); let streak=0; const d=new Date(now); if(!days.has(day)) d.setDate(d.getDate()-1); while(days.has(localDay(d.getTime()))) {streak++;d.setDate(d.getDate()-1);} return {minutes:today.reduce((sum,s)=>sum+s.minutes,0),sessions:today.length,streak}; }
export function nextMode(mode: Mode, count: number): Mode { return mode==='focus' ? count%4===0?'long':'short' : 'focus'; }
