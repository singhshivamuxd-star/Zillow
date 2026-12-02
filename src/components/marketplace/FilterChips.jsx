import { cn } from '../../utils/cn';

export function FilterChips({ chips, activeChip, onSelect, className }) {
  return (
    <div
      className={cn(
        'flex items-center gap-2.5 overflow-x-auto no-scrollbar py-1.5 px-1',
        className
      )}
    >
      {chips.map((chip) => {
        const isActive = activeChip === chip.value;
        const Icon = chip.icon;
        return (
          <button
            key={chip.value}
            type="button"
            onClick={() => onSelect(chip.value)}
            className={cn(
              'shrink-0 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold transition-all border',
              isActive
                ? 'bg-[#EBEBEB] border-[#DDDDDD] text-[#222222] shadow-sm'
                : 'bg-white border-[#EBEBEB] text-[#222222] shadow-sm hover:border-[#DDDDDD]'
            )}
          >
            {Icon && <Icon className="h-4 w-4 text-[#222222] stroke-[2]" />}
            <span>{chip.label}</span>
          </button>
        );
      })}
    </div>
  );
}
