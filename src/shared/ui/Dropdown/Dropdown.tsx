import { useState, useRef, useEffect } from 'react';
import styles from './Dropdown.module.css';
import { Checkbox } from '../checkbox/checkbox'; 

export interface DropdownProps {
  options: string[];
  placeholder: string;
  value?: string[];
  onChange?: (selected: string[]) => void;
  multiple?: boolean;
  showCloseIcon?: boolean; 
  className?: string;
}

export const Dropdown: React.FC<DropdownProps> = ({
  options,
  placeholder,
  value = [],
  onChange,
  multiple = false,
  showCloseIcon = false,
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleOption = (option: string) => {
    const newValue = value.includes(option)
      ? value.filter((v) => v !== option)
      : [...value, option];
    onChange?.(newValue);
  };

  const clearSelection = (e: React.MouseEvent) => {
     e.stopPropagation();
    onChange?.([]);
    setIsOpen(false);
  };

  const displayText = value.length > 0 ? value.join(', ') : placeholder;

  return (
    <div ref={dropdownRef} className={`${styles.dropdown} ${className}`}>
      <button
        type="button"
        className={`${styles.trigger} ${isOpen ? styles.open : ''}`}
        onClick={() => setIsOpen(prev => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className={`${value.length ? styles.selectedText : styles.placeholder}`}>
          {displayText}
        </span>

        <span>
          {showCloseIcon && value.length > 0 ? (
            <span className={`${styles.closeIcon}`} onClick={clearSelection}>
              <img src="./../assets/icons/cross.svg" alt="Close" />
            </span>
          ) : (
            <span className={`${styles.arrow} ${isOpen && multiple ? styles.open : ''}`}>
              <img src="./../assets/icons/chevron-down.svg" alt="Arrow" />
            </span>
          )}
        </span>
      </button>

      {isOpen && (
        <div className={styles.menu} role="listbox">
          {options.map((option, index) => (
            <div key={index} className={styles.option}>
              {multiple ? (
                <Checkbox
                  checkboxType="done"
                  isChecked={value.includes(option)}
                  label={option}
                  onChange={() => toggleOption(option)}
                />
              ) : (
                <span
                  className={value.includes(option) ? styles.selected : ''}
                  onClick={() => {
                    onChange?.([option]);
                    setIsOpen(false);
                  }}
                >
                  {option}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
