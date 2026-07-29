import React from 'react';

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
  disabled?: boolean;
}

export const Checkbox = ({ checked, onChange, className = '', disabled = false }: CheckboxProps) => {
  return (
    <input
      type="checkbox"
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
      className={`${className} h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded`}
      disabled={disabled}
    />
  );
};
