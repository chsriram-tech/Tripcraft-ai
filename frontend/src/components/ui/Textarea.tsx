import React from 'react';

const Textarea = ({
  placeholder = '',
  value = '',
  onChange,
  className = '',
  rows = 4,
  disabled = false,
  ...props
}) => {
  return (
    <textarea
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`
        block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 resize-none disabled:opacity-50 disabled:pointer-events-none
        ${className}
      `}
      rows={rows}
      disabled={disabled}
      {...props}
    />
  );
};

export { Textarea };