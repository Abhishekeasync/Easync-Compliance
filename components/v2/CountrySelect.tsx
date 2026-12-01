"use client";

import { countries } from "@easync/shared";
import { ChevronDown, Search } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";

export function CountrySelect({
  id,
  value,
  onChange,
  invalid,
  className,
}: {
  id: string;
  value: string;
  onChange: (code: string) => void;
  invalid: boolean;
  className: string;
}) {
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const selected = countries.find((country) => country.code === value);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return countries;
    return countries.filter((country) => country.name.toLowerCase().includes(term) || country.code.toLowerCase().includes(term));
  }, [query]);

  useEffect(() => {
    if (!open) return;
    searchRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const option = rootRef.current?.querySelector('[data-active="true"]');
    const list = rootRef.current?.querySelector('[role="listbox"]');
    if (!option || !list || !(list instanceof HTMLElement) || !(option instanceof HTMLElement)) return;
    const optionRect = option.getBoundingClientRect();
    const listRect = list.getBoundingClientRect();
    if (optionRect.top < listRect.top) list.scrollTop -= listRect.top - optionRect.top;
    else if (optionRect.bottom > listRect.bottom) list.scrollTop += optionRect.bottom - listRect.bottom;
  }, [open, activeIndex]);

  function close() {
    setOpen(false);
    setQuery("");
  }

  function choose(code: string) {
    onChange(code);
    close();
  }

  function onSearchKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => Math.min(index + 1, Math.max(filtered.length - 1, 0)));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      const country = filtered[activeIndex];
      if (country) choose(country.code);
    } else if (event.key === "Escape") {
      event.preventDefault();
      close();
    }
  }

  return (
    <div ref={rootRef} className={`relative ${open ? "z-20" : ""}`}>
      <button
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-invalid={invalid}
        aria-required="true"
        onClick={() => {
          if (open) {
            close();
            return;
          }
          const selectedIndex = filtered.findIndex((country) => country.code === value);
          setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0);
          setQuery("");
          setOpen(true);
        }}
        className={`${className} flex items-center justify-between gap-3 text-left`}
      >
        {selected ? <span className="truncate">{selected.name}</span> : <span className="truncate">Select one</span>}
        <ChevronDown className={`size-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      {open ? (
        <div className="absolute top-full right-0 left-0 z-30 mt-1 rounded-2xl border border-[#111111] bg-white shadow-[0_12px_32px_rgba(17,17,17,0.12)]">
          <div className="p-2 pb-1.5">
            <div className="flex items-center gap-2 rounded-xl border border-[#111111]/18 bg-[#f0f0f0] px-3 transition-[border-color] duration-150 focus-within:border-[#d5360c]">
              <Search className="size-4 shrink-0 text-[#111111]/55" aria-hidden="true" />
              <input
                ref={searchRef}
                type="text"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={onSearchKeyDown}
                placeholder="Search countries"
                aria-label="Search countries"
                aria-controls={listId}
                autoComplete="off"
                className="v2-country-search w-full bg-transparent py-2.5 text-[0.95rem] text-[#111111] outline-none placeholder:text-[#111111]/45"
              />
            </div>
          </div>
          <ul id={listId} role="listbox" aria-label="Countries" data-lenis-prevent className="max-h-56 overflow-y-auto py-1">
            {filtered.length === 0 ? (
              <li className="px-3.5 py-3 text-sm text-[#111111]">No countries match your search.</li>
            ) : (
              filtered.map((country, index) => {
                const isSelected = country.code === value;
                const active = index === activeIndex;
                return (
                  <li key={country.code} role="presentation">
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      data-active={active ? "true" : "false"}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => choose(country.code)}
                      className={`block w-full px-3.5 py-2.5 text-left text-sm text-[#111111] ${active ? "bg-[#f0f0f0]" : ""} ${isSelected ? "font-semibold" : ""}`}
                    >
                      {country.name}
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
