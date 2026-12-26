"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import Icon from "@/components/ui/Icon";
import { CategoryIcon } from "./RequestCard";

type Props = {
  categories: string[];
  value: string;
  onChange: (category: string) => void;
};

export default function CategoryFilter({ categories, value, onChange }: Props) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const open = active !== null;
  const options = ["", ...categories];
  const selected = Math.max(0, options.indexOf(value));

  useEffect(() => {
    if (!open) return;
    function position() {
      const menu = list.current;
      const rect = trigger.current?.getBoundingClientRect();
      if (!menu || !rect) return;
      const below = window.innerHeight - rect.bottom;
      const above = rect.top;
      const flip = below < menu.scrollHeight + 24 && above > below;
      menu.style.bottom = flip ? "calc(100% + 8px)" : "auto";
      menu.style.top = flip ? "auto" : "calc(100% + 8px)";
      menu.style.maxHeight = Math.max(96, (flip ? above : below) - 24) + "px";
    }
    function dismiss(event: Event) {
      if (!trigger.current?.parentElement?.contains(event.target as Node)) setActive(null);
    }
    position();
    window.addEventListener("resize", position);
    window.addEventListener("scroll", position);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      window.removeEventListener("resize", position);
      window.removeEventListener("scroll", position);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open, categories.length]);

  useEffect(() => {
    if (active !== null) list.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [active]);

  function choose(index: number) {
    onChange(options[index]);
    setActive(null);
    trigger.current?.focus({ preventScroll: true });
  }

  function handleKey(event: KeyboardEvent<HTMLButtonElement>) {
    const last = options.length - 1;
    switch (event.key) {
      case "ArrowDown": setActive(open ? Math.min(active + 1, last) : selected); break;
      case "ArrowUp": setActive(open ? Math.max(active - 1, 0) : selected); break;
      case "Home": setActive(0); break;
      case "End": setActive(last); break;
      case "Escape": setActive(null); break;
      case "Enter":
      case " ": if (open) choose(active); else setActive(selected); break;
      default: {
        if (event.key.length !== 1 || event.ctrlKey || event.metaKey || event.altKey) return;
        const index = options.findIndex((name) =>
          (name || "All categories").toLowerCase().startsWith(event.key.toLowerCase()));
        if (index >= 0) setActive(index);
      }
    }
    event.preventDefault();
  }

  return (
    <div className="relative w-full min-w-0 sm:w-64">
      <button type="button" ref={trigger} role="combobox" aria-label="Filter by category"
        aria-controls={id} aria-expanded={open} aria-haspopup="listbox"
        aria-activedescendant={open ? id + "-" + active : undefined}
        onClick={() => setActive(open ? null : selected)}
        onKeyDown={handleKey}
        className="flex w-full items-center gap-3 rounded-2xl border border-line bg-white py-2.5 pr-4 pl-3 text-sm font-semibold shadow-card hover:border-indigo-300 aria-expanded:border-brand aria-expanded:ring-4 aria-expanded:ring-indigo-100">
        <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-brand-soft text-brand">
          <Icon name="filter" size={18} />
        </span>
        <span className="truncate">{value || "All categories"}</span>
        <span className={`ml-auto text-muted motion-safe:transition-transform ${open ? "rotate-180" : ""}`}>
          <Icon name="chevron" size={17} />
        </span>
      </button>
      {open && (
        <ul ref={list} id={id} role="listbox" aria-label="Categories"
          onMouseDown={(event) => event.preventDefault()}
          className="absolute top-full right-0 z-30 w-full overflow-y-auto overscroll-contain rounded-[20px] border border-line bg-white p-1.5 shadow-[0_18px_55px_-12px_#22235a40,0_4px_12px_#22235a0a] motion-safe:animate-[rise_160ms_ease-out]">
          {options.map((name, index) => (
            <li key={name} role="option" id={id + "-" + index} aria-selected={name === value}
              onClick={() => choose(index)}
              className={`flex cursor-pointer items-center gap-3 rounded-xl px-2.5 py-1.5 text-sm font-medium hover:bg-canvas aria-selected:bg-brand-soft aria-selected:font-semibold aria-selected:text-brand-dark
                ${active === index && name !== value ? "bg-canvas ring-1 ring-indigo-200 ring-inset" : ""}`}>
              <CategoryIcon name={name} />
              <span className="wrap-anywhere">{name || "All categories"}</span>
              {name === value && (
                <span className="ml-auto grid size-5 shrink-0 place-items-center rounded-full bg-brand text-white">
                  <Icon name="check" size={14} />
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
