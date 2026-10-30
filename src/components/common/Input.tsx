import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightAction?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  leftIcon,
  rightAction,
  className = '',
  id,
  ...props
}) => {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="w-full flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-semibold text-slate-300 flex items-center justify-between"
        >
          <span>{label}</span>
          {props.required && <span className="text-rose-400 text-xs font-normal">*Obrigatório</span>}
        </label>
      )}

      <div className="relative flex items-center">
        {leftIcon && (
          <div className="absolute left-3.5 flex items-center pointer-events-none text-slate-400">
            {leftIcon}
          </div>
        )}

        <input
          id={inputId}
          className={`
            w-full min-h-[50px] bg-slate-900 border text-slate-100 placeholder:text-slate-500
            rounded-xl text-base px-4 py-2.5 transition-colors duration-150
            focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500
            ${leftIcon ? 'pl-11' : ''}
            ${rightAction ? 'pr-12' : ''}
            ${error ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-700/80 hover:border-slate-600'}
            ${className}
          `}
          {...props}
        />

        {rightAction && (
          <div className="absolute right-3 flex items-center">
            {rightAction}
          </div>
        )}
      </div>

      {error ? (
        <p className="text-xs font-medium text-rose-400 mt-0.5">{error}</p>
      ) : helperText ? (
        <p className="text-xs text-slate-400 mt-0.5">{helperText}</p>
      ) : null}
    </div>
  );
};
