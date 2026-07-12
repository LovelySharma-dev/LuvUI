import { useState } from "react";
import { ChevronDown } from "lucide-react";

const Accordion = ({
  items = [],
}) => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const open = openIndex === index;

        return (
          <div
            key={index}
            className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)]"
          >
            <button
              onClick={() =>
                setOpenIndex(open ? null : index)
              }
              className="flex w-full items-center justify-between p-4"
            >
              <span className="font-medium">
                {item.title}
              </span>

              <ChevronDown
                size={18}
                className={`transition-transform ${
                  open ? "rotate-180" : ""
                }`}
              />
            </button>

            {open && (
              <div className="border-t border-[var(--border)] p-4 text-[var(--muted-foreground)] animate-slide-down">
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Accordion;