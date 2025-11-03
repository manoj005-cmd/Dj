import { useState } from 'react';
import WeeklyCalendar from '../WeeklyCalendar';

export default function WeeklyCalendarExample() {
  const [selectedDay, setSelectedDay] = useState<string>("2024-01-08");

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <WeeklyCalendar
        selectedDay={selectedDay}
        onDaySelect={(date) => {
          setSelectedDay(date);
          console.log('Selected day:', date);
        }}
      />
    </div>
  );
}
