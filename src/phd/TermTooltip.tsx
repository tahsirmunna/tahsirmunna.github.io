import React, { useState, useRef, useEffect } from 'react';
import { GLOSSARY_TERMS } from './data';

interface TermTooltipProps {
  termKey: keyof typeof GLOSSARY_TERMS;
  children: React.ReactNode;
}

export const TermTooltip: React.FC<TermTooltipProps> = ({ termKey, children }) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLSpanElement>(null);
  const entry = GLOSSARY_TERMS[termKey];

  useEffect(() => {
    if (!open) return;
    const handleOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  if (!entry) {
    return <>{children}</>;
  }

  return (
    <span
      ref={containerRef}
      data-term-tooltip={String(termKey)}
      className="relative inline-flex items-baseline gap-0.5"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <strong className="font-semibold text-[#0F2A44] underline decoration-[#0E9F9A]/50 decoration-dotted underline-offset-4">
        {children}
      </strong>
      <button
        type="button"
        data-term-trigger=""
        onClick={() => setOpen((prev) => !prev)}
        onFocus={() => setOpen(true)}
        aria-expanded={open}
        aria-label={`Explain ${entry.term}`}
        className="inline-flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-semibold text-[#0A7A76] hover:bg-[#0E9F9A]/15 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0E9F9A] transition-colors align-super cursor-pointer"
      >
        ⓘ
      </button>
      <span
        role="tooltip"
        data-term-panel=""
        className={`${open ? '' : 'phd-hidden '}absolute bottom-full left-1/2 z-40 mb-2 w-72 max-w-[85vw] -translate-x-1/2 rounded-lg border border-slate-200 bg-white p-3.5 text-left text-xs leading-relaxed text-[#0F2A44] shadow-lg`}
      >
        <span className="block font-semibold text-[#0A7A76] mb-1">{entry.term}</span>
        <span className="block text-[#0F2A44]">{entry.definition}</span>
        {entry.example && (
          <span className="mt-1.5 block text-[11px] text-[#465E73] italic">
            Example: {entry.example}
          </span>
        )}
      </span>
    </span>
  );
};
