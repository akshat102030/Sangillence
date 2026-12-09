import React from 'react';

const FormSelect = ({
  id,
  label,
  value,
  onChange,
  options,
  error,
  required = false,
}) => {
  return (
    <div className="mb-4">
      <label
        htmlFor={id}
        className="block text-sm font-medium text-[var(--sg-text-secondary)] mb-1"
      >
        {label} {required && <span className="text-[var(--sg-status-error)]">*</span>}
      </label>
      <select
        id={id}
        value={value}
        onChange={onChange}
        className={`w-full px-4 py-2 rounded-md border bg-[var(--sg-bg-elevated)] text-[var(--sg-text-primary)] shadow-[var(--sg-shadow-1)] focus:outline-none focus:ring-2 focus:ring-[var(--sg-border-focus)] transition-all ${
          error ? 'border-[var(--sg-status-error)]' : 'border-[var(--sg-border-strong)]'
        }`}
        required={required}
      >
        <option value="">Select an option</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <p className="mt-1 text-sm text-[var(--sg-status-error)]">{error}</p>}
    </div>
  );
};

export default FormSelect;
