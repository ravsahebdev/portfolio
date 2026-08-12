import { useState } from "react";
import { Plus } from "lucide-react";

export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="accordion">
      {items.map((item, i) => {
        const isOpen = openIndex === i;

        return (
          <div
            key={item.q}
            className={`accordion__item ${isOpen ? "is-open" : ""}`}
          >
            <button
              className="accordion__trigger"
              onClick={() => setOpenIndex(isOpen ? -1 : i)}
              aria-expanded={isOpen}
            >
              <span>{item.q}</span>
              <Plus size={18} className="accordion__icon" />
            </button>

            <div
              className="accordion__panel"
              style={{
                maxHeight: isOpen ? "400px" : "0px",
              }}
            >
              <p className="accordion__answer">{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
