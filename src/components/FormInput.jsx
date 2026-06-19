import React from 'react';

const FormInput = ({
  label,
  name,
  type = 'text',
  value,
  onChange,
  error,
  placeholder = '',
  required = false,
  options = [],
  rows = 3,
  disabled = false
}) => {
  const isSelect = type === 'select';
  const isTextArea = type === 'textarea';

  return (
    <div className="form-group">
      <label htmlFor={name} className={`form-label ${required ? 'required' : ''}`}>
        {label}
      </label>
      
      {isSelect ? (
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className={`form-input filter-select ${error ? 'form-input-error' : ''}`}
          required={required}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : isTextArea ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          rows={rows}
          className={`form-input ${error ? 'form-input-error' : ''}`}
          required={required}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={`form-input ${error ? 'form-input-error' : ''}`}
          required={required}
        />
      )}
      
      {error && <span className="input-error-msg">{error}</span>}
    </div>
  );
};

export default FormInput;
