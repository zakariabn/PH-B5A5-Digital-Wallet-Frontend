import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { roles } from "@/constant";
import { useEffect, useId, useState } from "react";

interface IGroupSwitcherOptions {
  label: string;
  value: string;
}

interface IProps {
  onChange: (value: string) => void;
  errorMessage?: string | undefined;
  options?: IGroupSwitcherOptions[];
}

const defaultOptions = [
  { label: "Personal", value: roles.personal },
  { label: "Agent", value: roles.agent },
  { label: "Admin", value: roles.admin },
];

export default function GroupSwitch({
  onChange,
  errorMessage,
  options = defaultOptions,
}: IProps) {
  const id = useId();
  const [selectedValue, setSelectedValue] = useState(options[0].value);
  const selectedIndex = options.findIndex((o) => o.value === selectedValue);

  useEffect(() => {
    onChange(selectedValue);
  }, [selectedValue, onChange]);

  return (
    <div>
      <div className='w-full bg-input/50 inline-flex h-9 rounded-md p-0.5 relative overflow-hidden'>
        <RadioGroup
          value={selectedValue}
          onValueChange={setSelectedValue}
          // ✅ use inline style for dynamic grid
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${options.length}, 1fr)`,
          }}
          className='relative items-center text-sm font-medium w-full'>
          {/* highlight bar */}
          <div
            className='absolute inset-y-0 bg-background rounded-sm shadow-xs transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]'
            style={{
              width: `${100 / options.length}%`,
              transform: `translateX(${selectedIndex * 100}%)`,
            }}
          />

          {options.map((opt, idx) => (
            <label
              key={opt.value}
              htmlFor={`${id}-${idx}`}
              className={`relative z-10 inline-flex h-full cursor-pointer items-center justify-center px-4 whitespace-nowrap transition-colors select-none ${
                selectedValue === opt.value
                  ? "text-foreground"
                  : "text-muted-foreground/70"
              }`}>
              {opt.label}
              <RadioGroupItem
                id={`${id}-${idx}`}
                value={opt.value}
                className='sr-only'
              />
            </label>
          ))}
        </RadioGroup>
      </div>
      {errorMessage && (
        <p className='text-sm text-red-500 mt-2'>{errorMessage}</p>
      )}
    </div>
  );
}
