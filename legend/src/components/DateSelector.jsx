import { useState } from "react";
import dayjs from "dayjs";

export default function DateSelector() {
  const [selectedDate, setSelectedDate] = useState(dayjs().format("YYYY-MM-DD"));

  // Generate the next 7 days dynamically
  const dates = Array.from({ length: 7 }, (_, i) => {
    const date = dayjs().add(i, "day");
    return {
      full: date.format("YYYY-MM-DD"),
      day: date.format("ddd"), // Mon, Tue
      num: date.format("DD"), // 01, 02
    };
  });

  return (
    <div className="w-full overflow-x-auto bg-gray-900 py-4">
      <div className="flex gap-4 px-4 min-w-max">
        {dates.map((d) => (
          <button
            key={d.full}
            onClick={() => setSelectedDate(d.full)}
            className={`flex flex-col items-center px-4 py-2 rounded-lg 
                        ${selectedDate === d.full ? "bg-red-600 text-white" : "bg-white text-gray-900 hover:bg-red-200"}`}
          >
            <span className="font-bold">{d.day}</span>
            <span>{d.num}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
