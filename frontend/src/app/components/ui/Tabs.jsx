import { useState } from "react";

const Tabs = ({
  items = [],
  defaultValue,
  className = "",
}) => {
  const initialTab =
    defaultValue ?? items[0]?.value ?? "";

  const [activeTab, setActiveTab] = useState(initialTab);

  const activeContent = items.find(
    (item) => item.value === activeTab
  );

  return (
    <div className={className}>
      <div
        className="
          inline-flex
          rounded-[var(--radius)]
          border
          border-[var(--border)]
          bg-[var(--secondary)]
          p-1
        "
      >
        {items.map((item) => (
          <button
            key={item.value}
            onClick={() => setActiveTab(item.value)}
            className={`
              rounded-[var(--radius-sm)]
              px-4
              py-2
              text-sm
              font-medium
              transition-all
              duration-200
              ${
                activeTab === item.value
                  ? "bg-[var(--primary)] text-white shadow-[var(--shadow-primary)]"
                  : "text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
              }
            `}
          >
            {item.icon && (
              <span className="mr-2 inline-flex">
                {item.icon}
              </span>
            )}

            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {activeContent?.content}
      </div>
    </div>
  );
};

export default Tabs;