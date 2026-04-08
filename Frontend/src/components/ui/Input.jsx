import React from "react";
import "../../styles/global.css";

const Input = ({
  label,
  type = "text",
  name,
  value,
  onChange,
  placeholder,
  required = false,
  className = "",
  wrapperClassName = "",
  disabled = false,
  icon = null,
  onIconClick = null,
  ...props
}) => {
  return (
    <div className={`input-group ${wrapperClassName}`} style={{ position: 'relative' }}>
      {label && <label>{label}</label>}
      <div style={{ position: 'relative', width: '100%' }}>
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          className={`input-field-glass ${className}`}
          style={{ paddingRight: icon ? '45px' : '15px' }}
          {...props}
        />
        {icon && (
          <div 
            onClick={onIconClick} 
            className="input-icon-right"
            style={{
              position: 'absolute',
              right: '15px',
              top: '50%',
              transform: 'translateY(-50%)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'rgba(255, 255, 255, 0.6)',
              transition: 'color 0.2s ease',
              zIndex: 5
            }}
          >
            {icon}
          </div>
        )}
      </div>
    </div>
  );
};

export default Input;


