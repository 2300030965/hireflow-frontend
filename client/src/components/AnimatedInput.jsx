import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export const AnimatedInput = ({
  id,
  label,
  type = 'text',
  error,
  hint,
  icon: Icon,
  rightElement,
  className = '',
  containerClassName = '',
  as = 'input',
  rows = 3,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [focused, setFocused] = useState(false);

  const isPassword = type === 'password';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

  const sharedClasses = `input-field ${Icon ? 'pl-10' : ''} ${
    isPassword ? 'pr-10' : ''
  } ${
    error
      ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/15'
      : ''
  } ${className}`;

  return (
    <div className={containerClassName}>
      {(label || rightElement) && (
        <div className="mb-1.5 flex items-center justify-between gap-2">
          {label && (
            <label
              htmlFor={id}
              className={`block text-xs font-semibold transition-colors ${
                focused
                  ? 'text-[#5145CD] dark:text-[#8B5CF6]'
                  : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              {label}
            </label>
          )}
          {rightElement}
        </div>
      )}

      <div className="relative">
        {Icon && (
          <Icon
            className={`pointer-events-none absolute left-3.5 top-3 h-4 w-4 transition-colors ${
              focused ? 'text-[#5145CD] dark:text-[#8B5CF6]' : 'text-slate-400'
            }`}
          />
        )}

        {as === 'textarea' ? (
          <textarea
            id={id}
            rows={rows}
            onFocus={(e) => {
              setFocused(true);
              props.onFocus?.(e);
            }}
            onBlur={(e) => {
              setFocused(false);
              props.onBlur?.(e);
            }}
            className={sharedClasses}
            {...props}
          />
        ) : (
          <input
            id={id}
            type={inputType}
            onFocus={(e) => {
              setFocused(true);
              props.onFocus?.(e);
            }}
            onBlur={(e) => {
              setFocused(false);
              props.onBlur?.(e);
            }}
            className={sharedClasses}
            {...props}
          />
        )}

        {isPassword && (
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-2.5 top-2 rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-700 dark:hover:text-slate-200"
            aria-label={showPassword ? 'Hide secret value' : 'Reveal secret value'}
            title={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </motion.button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {error ? (
          <motion.p
            key="error"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="mt-1 text-xs font-medium text-[#EF4444]"
          >
            {error}
          </motion.p>
        ) : hint ? (
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{hint}</p>
        ) : null}
      </AnimatePresence>
    </div>
  );
};
