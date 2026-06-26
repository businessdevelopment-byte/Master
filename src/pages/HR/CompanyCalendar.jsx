import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { COMPANY_CALENDAR_EVENTS } from '../../data/hrDummyData';

const TYPE_COLORS = {
  meeting: 'bg-blue-500',
  holiday: 'bg-red-500',
  training: 'bg-green-500',
  review: 'bg-amber-500',
  event: 'bg-purple-500',
};
const TYPE_BADGE = {
  meeting: 'bg-blue-100 text-blue-700',
  holiday: 'bg-red-100 text-red-700',
  training: 'bg-green-100 text-green-700',
  review: 'bg-amber-100 text-amber-700',
  event: 'bg-purple-100 text-purple-700',
};

const CompanyCalendar = () => {
  const [events, setEvents] = useState([]);
  const [currentDate, setCurrentDate] = useState(new Date(2026, 5, 1)); // June 2026
  const [selectedDate, setSelectedDate] = useState(null);

  useEffect(() => { setEvents(COMPANY_CALENDAR_EVENTS); }, []);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const getEventsForDate = (day) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return events.filter(e => e.date === dateStr);
  };

  const upcomingEvents = events
    .filter(e => e.date >= new Date().toISOString().split('T')[0])
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 5);

  const selectedDateStr = selectedDate
    ? `${year}-${String(month + 1).padStart(2, '0')}-${String(selectedDate).padStart(2, '0')}`
    : null;
  const selectedEvents = selectedDateStr ? events.filter(e => e.date === selectedDateStr) : [];

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-bold text-gray-800">Company Calendar</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border p-5">
          <div className="flex items-center justify-between mb-4">
            <button onClick={prevMonth} className="p-2 hover:bg-gray-100 rounded-lg"><ChevronLeft size={20} /></button>
            <h2 className="text-lg font-bold text-gray-800">{monthNames[month]} {year}</h2>
            <button onClick={nextMonth} className="p-2 hover:bg-gray-100 rounded-lg"><ChevronRight size={20} /></button>
          </div>

          <div className="grid grid-cols-7 gap-1 mb-2">
            {days.map(d => <div key={d} className="text-center text-xs font-semibold text-gray-400 py-1">{d}</div>)}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: firstDay }).map((_, i) => <div key={`empty-${i}`} />)}
            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(day => {
              const dayEvents = getEventsForDate(day);
              const isSelected = selectedDate === day;
              const isToday = new Date().getDate() === day && new Date().getMonth() === month && new Date().getFullYear() === year;
              return (
                <div key={day} onClick={() => setSelectedDate(day === selectedDate ? null : day)}
                  className={`min-h-[60px] p-1 rounded-lg border cursor-pointer transition-colors ${isSelected ? 'border-indigo-500 bg-indigo-50' : isToday ? 'border-indigo-200 bg-indigo-25' : 'border-transparent hover:bg-gray-50'}`}>
                  <span className={`text-sm font-medium block mb-1 ${isToday ? 'text-indigo-600 font-bold' : 'text-gray-700'}`}>{day}</span>
                  {dayEvents.slice(0, 2).map(ev => (
                    <div key={ev.id} className={`text-[10px] text-white rounded px-1 py-0.5 mb-0.5 truncate ${TYPE_COLORS[ev.type]}`}>{ev.title}</div>
                  ))}
                  {dayEvents.length > 2 && <div className="text-[10px] text-gray-400">+{dayEvents.length - 2} more</div>}
                </div>
              );
            })}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Upcoming Events */}
          <div className="bg-white rounded-xl shadow-sm border p-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Upcoming Events</h3>
            <div className="space-y-2">
              {upcomingEvents.map(ev => (
                <div key={ev.id} className="flex items-start gap-2">
                  <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${TYPE_COLORS[ev.type]}`} />
                  <div>
                    <p className="text-sm font-medium text-gray-800">{ev.title}</p>
                    <p className="text-xs text-gray-400">{ev.date}{ev.time ? ` · ${ev.time}` : ''}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="bg-white rounded-xl shadow-sm border p-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Event Types</h3>
            <div className="space-y-1.5">
              {Object.entries(TYPE_COLORS).map(([type, color]) => (
                <div key={type} className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${color}`} />
                  <span className="text-sm text-gray-600 capitalize">{type}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Selected date events */}
          {selectedDate && (
            <div className="bg-white rounded-xl shadow-sm border p-4">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">{monthNames[month]} {selectedDate}</h3>
              {selectedEvents.length === 0 ? (
                <p className="text-sm text-gray-400">No events on this date</p>
              ) : selectedEvents.map(ev => (
                <div key={ev.id} className="mb-3">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${TYPE_BADGE[ev.type]} capitalize`}>{ev.type}</span>
                  <p className="text-sm font-medium text-gray-800 mt-1">{ev.title}</p>
                  {ev.time && <p className="text-xs text-gray-500">{ev.time} · {ev.location}</p>}
                  {ev.description && <p className="text-xs text-gray-400 mt-1">{ev.description}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CompanyCalendar;
