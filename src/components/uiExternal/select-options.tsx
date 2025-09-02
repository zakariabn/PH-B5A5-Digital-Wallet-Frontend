import { useId } from "react";

import { Label } from "@/components/ui/label";
import { SelectNative } from "@/components/ui/select-native";
import { cn } from "@/lib/utils";

interface IProps {
  optionItems: {
    label: string;
    value: string;
  }[];
  label?: string;
  className?: string;
  onChange: (value: string) => void;
}

export default function SelectOptions({
  optionItems,
  label,
  className,
  onChange,
}: IProps) {
  const id = useId();

  return (
    <div className={cn("*:not-first:mt-2", className)}>
      {label && <Label htmlFor={id}>{label}</Label>}
      <div className='w-full'>
        <SelectNative id={id} onChange={(e) => onChange(e.target.value)}>
          {optionItems.map((option, index) => (
            <option key={index} value={option.value}>
              {option.label}
            </option>
          ))}
        </SelectNative>
      </div>
    </div>
  );
}
