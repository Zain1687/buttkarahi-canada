import clsx from "clsx";
import React from "react";

interface Props {
  tab: number;
  setTab: (tab: number) => void;
  tabs?: { id: number; title: string; value: number }[];
}

export default function TabsProduct({ tab, setTab, tabs = [] }: Props) {
  return (
    <div className="grid grid-cols-2 gap-4 py-4 mt-4 border-b-2 border-neutral-700 sm:grid-cols-4 md:grid-cols-6">
      {tabs.map((item) => (
        <button
          key={item.id}
          onClick={() => setTab(item.value)}
          className={clsx(
            "h-12 px-4 text-xs sm:text-sm whitespace-nowrap text-center transition border-b-2 focus:outline-none",
            item.value === tab
              ? "text-primary-500 border-primary-500"
              : "text-neutral-500 hover:text-neutral-900 border-transparent hover:border-neutral-900"
          )}
        >
          {item.title}
        </button>
      ))}
    </div>
  );
}
