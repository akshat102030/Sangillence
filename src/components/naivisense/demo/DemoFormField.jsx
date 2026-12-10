import { forwardRef } from 'react';

/**
 * Accessible form control wrapper supporting text/email inputs, select dropdowns,
 * and textareas with proper label linkage, error descriptions, and character hints.
 */
const DemoFormField = forwardRef(function DemoFormField(
  {
    id,
    name,
    label,
    as = 'input',
    type = 'text',
    value,
    onChange,
    onBlur,
    error = '',
    hint = '',
    required = false,
    disabled = false,
    placeholder = '',
    maxLength,
    rows = 4,
    options = [],
    autoComplete,
  },
  ref
) {
  const errorId = error ? `${id}-error` : undefined;
  const hintId = hint ? `${id}-hint` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined;

  const baseClass = `sg-demo-control ${
    error ? 'sg-demo-control--error' : ''
  }`.trim();

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="sg-demo-label">
          <span>{label}</span>
          {required ? (
            <span className="text-[var(--sg-status-error)] ml-1" aria-hidden="true">
              *
            </span>
          ) : (
            <span className="text-[var(--sg-text-muted)] text-[11px] font-normal ml-1.5">
              (Optional)
            </span>
          )}
        </label>

        {typeof maxLength === 'number' && as === 'textarea' && (
          <span className="text-[11px] font-mono text-[var(--sg-text-muted)]">
            {value.length}/{maxLength}
          </span>
        )}
      </div>

      {as === 'select' && (
        <select
          ref={ref}
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          required={required}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={baseClass}
        >
          <option value="">{placeholder || 'Select an option'}</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      )}

      {as === 'textarea' && (
        <textarea
          ref={ref}
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          required={required}
          disabled={disabled}
          rows={rows}
          maxLength={maxLength}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={`${baseClass} sg-demo-textarea`.trim()}
        />
      )}

      {as === 'input' && (
        <input
          ref={ref}
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          required={required}
          disabled={disabled}
          maxLength={maxLength}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={baseClass}
        />
      )}

      {hint && !error && (
        <p
          id={hintId}
          className="text-[length:var(--sg-text-caption-size)] text-[var(--sg-text-muted)]"
        >
          {hint}
        </p>
      )}

      {error && (
        <p
          id={errorId}
          role="alert"
          className="text-[length:var(--sg-text-caption-size)] font-medium text-[var(--sg-status-error)]"
        >
          {error}
        </p>
      )}
    </div>
  );
});

export default DemoFormField;
