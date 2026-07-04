import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus, Clock, X } from "lucide-react";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showAdd, setShowAdd] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  // Sample events
  const events: Record<string, { title: string; type: string; color: string }[]> = {
    "3": [{ title: "Team Standup", type: "meeting", color: "bg-blue-400" }],
    "7": [{ title: "Field Inspection", type: "deadline", color: "bg-red-400" }],
    "12": [{ title: "Board Meeting", type: "meeting", color: "bg-purple-400" }, { title: "Report Due", type: "deadline", color: "bg-amber-400" }],
    "15": [{ title: "VIP Escalation Review", type: "meeting", color: "bg-red-500" }],
    "20": [{ title: "Staff Training", type: "event", color: "bg-emerald-400" }],
    "25": [{ title: "Month-end Close", type: "deadline", color: "bg-orange-400" }],
    "28": [{ title: "Quarterly Review", type: "meeting", color: "bg-blue-500" }],
  };

  const getDateStr = (day: number) => `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  const todayStr = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, "0")}-${String(new Date().getDate()).padStart(2, "0")}`;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Calendar</h1>
          <p className="text-xs text-warm-500 dark:text-slate-400 mt-0.5">Schedule and events</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="btn-gold px-4 py-2 text-sm flex items-center gap-1.5">
          <Plus className="w-4 h-4" /> Add Event
        </button>
      </div>

      <div className="glass-card p-5 dark:bg-slate-800 dark:border-slate-700">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <button onClick={prevMonth} className="p-1.5 rounded-lg hover:bg-[#F5F1EB] dark:hover:bg-slate-700 transition-colors">
            <ChevronLeft className="w-4 h-4 text-slate-600 dark:text-slate-400" />
          </button>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">{MONTHS[month]} {year}</h2>
          <button onClick={nextMonth} className="p-1.5 rounded-lg hover:bg-[#F5F1EB] dark:hover:bg-slate-700 transition-colors">
            <ChevronRight className="w-4 h-4 text-slate-600 dark:text-slate-400" />
          </button>
        </div>

        {/* Days Header */}
        <div className="grid grid-cols-7 gap-1 mb-1">
          {DAYS.map(d => <div key={d} className="text-center text-[10px] font-semibold text-warm-400 dark:text-slate-500 uppercase py-1">{d}</div>)}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: firstDay }).map((_, i) => <div key={`empty-${i}`} className="h-20" />)}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const dateStr = getDateStr(day);
            const dayEvents = events[String(day)] || [];
            const isToday = dateStr === todayStr;
            const isSelected = selectedDate && dateStr === `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, "0")}-${String(selectedDate.getDate()).padStart(2, "0")}`;

            return (
              <div key={day} onClick={() => setSelectedDate(new Date(year, month, day))}
                className={`h-20 rounded-lg border p-1 cursor-pointer transition-all ${
                  isSelected ? "border-[#C4943A] bg-[#C4943A]/5 dark:bg-[#C4943A]/10" :
                  isToday ? "border-blue-300 bg-blue-50 dark:bg-blue-950/30" :
                  "border-transparent hover:bg-[#F5F1EB] dark:hover:bg-slate-700"
                }`}>
                <div className={`text-xs font-medium ${isToday ? "text-blue-600" : "text-slate-700 dark:text-slate-300"}`}>{day}</div>
                <div className="space-y-0.5 mt-0.5">
                  {dayEvents.slice(0, 2).map((e, j) => (
                    <div key={j} className={`${e.color} text-white text-[8px] px-1 py-0.5 rounded truncate`}>{e.title}</div>
                  ))}
                  {dayEvents.length > 2 && <div className="text-[8px] text-warm-400 pl-1">+{dayEvents.length - 2} more</div>}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Date Events */}
      {selectedDate && (
        <div className="glass-card p-4 dark:bg-slate-800 dark:border-slate-700">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
            Events for {selectedDate.toLocaleDateString("en-ZA", { weekday: "long", day: "numeric", month: "long" })}
          </h3>
          {(() => {
            const dayEvents = events[String(selectedDate.getDate())] || [];
            return dayEvents.length > 0 ? (
              <div className="space-y-2">
                {dayEvents.map((e, i) => (
                  <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg bg-white/60 dark:bg-slate-700/50">
                    <div className={`w-2 h-2 rounded-full ${e.color}`} />
                    <div className="flex-1">
                      <p className="text-xs font-medium text-slate-800 dark:text-slate-200">{e.title}</p>
                      <p className="text-[10px] text-warm-400 capitalize">{e.type}</p>
                    </div>
                    <Clock className="w-3 h-3 text-warm-400" />
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-warm-400 dark:text-slate-500">No events scheduled</p>
            );
          })()}
        </div>
      )}

      {/* Add Event Modal */}
      {showAdd && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowAdd(false)}>
          <div className="glass-card p-6 max-w-md w-full dark:bg-slate-800" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Add Event</h2>
              <button onClick={() => setShowAdd(false)} className="text-warm-400 hover:text-warm-600"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-3">
              <input placeholder="Event title" className="w-full px-3 py-2 rounded-lg border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-700 text-sm dark:text-white" />
              <div className="grid grid-cols-2 gap-3">
                <select className="w-full px-3 py-2 rounded-lg border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-700 text-sm dark:text-white">
                  <option>Meeting</option><option>Deadline</option><option>Reminder</option><option>Leave</option><option>Event</option>
                </select>
                <input type="date" className="w-full px-3 py-2 rounded-lg border border-warm-200 dark:border-slate-700 bg-white dark:bg-slate-700 text-sm dark:text-white" />
              </div>
              <button onClick={() => setShowAdd(false)} className="w-full btn-gold py-2.5 text-sm">Add Event</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
