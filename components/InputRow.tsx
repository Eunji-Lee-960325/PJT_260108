import React from 'react';

interface InputRowProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  suffix?: string;
  type?: 'number' | 'text';
}

const InputRow: React.FC<InputRowProps> = ({ label, value, onChange, placeholder, suffix, type = 'text' }) => {
  // Handler to enforce numeric only input but allow commas
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Remove existing commas to check validity
    const rawValue = e.target.value.replace(/,/g, '');
    // Allow empty string or numbers
    if (rawValue === '' || /^\d+$/.test(rawValue)) {
      onChange(e.target.value);
    }
  };

  return (
    <div className="flex items-center justify-between py-4 border-b border-gray-200 w-full relative">
      <label className="text-gray-500 font-medium whitespace-nowrap pr-4 min-w-[80px]">
        {label}
      </label>
      <div className="flex-1 flex items-center justify-end relative">
        <input
          type={type}
          inputMode="numeric"
          pattern="[0-9]*"
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          className="w-full text-right bg-transparent text-gray-900 font-bold text-xl focus:outline-none placeholder-gray-300"
        />
        {suffix && <span className="text-gray-400 ml-1 font-normal">{suffix}</span>}
      </div>
    </div>
  );
};

export default InputRow;