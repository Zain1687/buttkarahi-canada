import React from "react";

type HoursEntry = {
  day: string;
  hours: string;
};

const DEFAULT_HOURS: HoursEntry[] = [
  { day: "Monday", hours: "12 PM - 10 PM" },
  { day: "Tuesday", hours: "12 PM - 10 PM" },
  { day: "Wednesday", hours: "12 PM - 10 PM" },
  { day: "Thursday", hours: "12 PM - 10 PM" },
  { day: "Friday", hours: "12 PM - 10 PM" },
  { day: "Saturday", hours: "12 PM - 10 PM" },
  { day: "Sunday", hours: "12 PM - 10 PM" },
];

const parseHours = (hours: string) => {
  const parts = hours
    .split("-")
    .map((part) => part.trim())
    .filter(Boolean);
  if (parts.length >= 2) {
    return { open: parts[0], close: parts.slice(1).join(" - ") };
  }

  return { open: hours.trim(), close: "" };
};

const Times: React.FC<{ hours?: HoursEntry[] }> = ({ hours }) => {
  const resolvedHours = (hours && hours.length > 0 ? hours : DEFAULT_HOURS).map(
    (entry) => ({ ...entry, ...parseHours(entry.hours) }),
  );

  return (
    <>
      {" "}
      <div className="mt-2 space-y-1">
        {resolvedHours.map((entry) => (
          <div key={entry.day} className="flex justify-start ">
            <span className="ml-1 font-medium text-left w-28">
              {entry.day}:
            </span>
            <div className="flex items-center ">
              <span className="w-[50px] text-nowrap text-left ">
                {entry.open}
              </span>
              <span className="w-[20px] text-nowrap text-center">
                {entry.close ? "-" : ""}
              </span>
              <span className="w-[50px] text-nowrap text-left">
                {entry.close}
              </span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Times;
