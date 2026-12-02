import { Search, SlidersHorizontal, X } from 'lucide-react';
import { cn } from '../../utils/cn';

export function SearchBar({
  value,
  onChange,
  onSubmit,
  onOpenFilters,
  placeholder = 'Where to?',
  subtext = 'Anywhere · Any week · Add guests',
  className,
}) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit?.(value);
        }}
        className="flex flex-1 items-center gap-3 rounded-full bg-white border border-[#EBEBEB] px-4 py-2.5 shadow-pill focus-within:border-[#222222] transition-colors"
      >
        <Search className="h-[18px] w-[18px] text-[#222222] stroke-[2.5] shrink-0" />
        <div className="flex-1 min-w-0">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full bg-transparent text-[14px] font-semibold text-[#222222] placeholder:text-[#222222] placeholder:font-semibold focus:outline-none leading-tight"
          />
          {!value && (
            <p className="text-[12px] text-[#717171] truncate leading-tight mt-0.5">
              {subtext}
            </p>
          )}
        </div>
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label="Clear search"
            className="p-1 rounded-full text-[#717171] hover:text-[#222222] hover:bg-[#F7F7F7]"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </form>

      {onOpenFilters && (
        <button
          type="button"
          onClick={onOpenFilters}
          aria-label="Open filters"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white border border-[#DDDDDD] text-[#222222] shadow-sm hover:border-[#222222] transition-colors"
        >
          <SlidersHorizontal className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
