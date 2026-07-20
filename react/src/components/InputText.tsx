import { forwardRef } from "react";

type InputTextProps = {
  placeholder: string;
  value: string;
  onChangeValue: (value: string) => void;
};

export const InputText = forwardRef<HTMLInputElement, InputTextProps>(
  function InputText({ placeholder, value, onChangeValue }, ref) {
    return (
      <input
        ref={ref}
        className="w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-white"
        type="text"
        value={value}
        onChange={(event) => onChangeValue(event.target.value)}
        placeholder={placeholder}
      />
    );
  },
);
