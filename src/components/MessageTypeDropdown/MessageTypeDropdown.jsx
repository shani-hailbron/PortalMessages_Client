import React, { useEffect, useRef, useState } from 'react';
import { DropdownChevronIcon } from '../../assets/icons';
import { ALL_TYPES, MESSAGE_TYPES, MORE_TEXT } from '../../utils/Dec';
import './MessageTypeDropdown.css';

const OPTIONS = [{ id: ALL_TYPES, label: MORE_TEXT.ALL_TYPES }, ...MESSAGE_TYPES];

// "סוג: כל הסוגים" filter: single choice, "כל הסוגים" by default.
const MessageTypeDropdown = ({ value, onChange }) => {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const optionRefs = useRef([]);
  const selected = OPTIONS.find(option => option.id === value) || OPTIONS[0];

  useEffect(() => {
    if (!open) return undefined;
    const closeOnOutside = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener('mousedown', closeOnOutside);
    const selectedIndex = OPTIONS.findIndex(option => option.id === selected.id);
    optionRefs.current[selectedIndex]?.focus();
    return () => document.removeEventListener('mousedown', closeOnOutside);
  }, [open, selected.id]);

  const choose = (option) => {
    onChange(option.id);
    setOpen(false);
  };

  const onMenuKeyDown = (event) => {
    const index = optionRefs.current.indexOf(document.activeElement);
    if (event.key === 'Escape') {
      setOpen(false);
      rootRef.current?.querySelector('.type-dropdown__trigger')?.focus();
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      const next = (index + step + OPTIONS.length) % OPTIONS.length;
      optionRefs.current[next]?.focus();
    } else if (event.key === 'Tab') {
      setOpen(false);
    }
  };

  return (
    <div className="type-dropdown" ref={rootRef}>
      <button
        type="button"
        className="type-dropdown__trigger"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen(previous => !previous)}
      >
        <span className="type-dropdown__label">{MORE_TEXT.TYPE_LABEL}</span>
        <span className="type-dropdown__value">{selected.label}</span>
        <span className={`type-dropdown__chevron${open ? ' type-dropdown__chevron--open' : ''}`}>
          <DropdownChevronIcon aria-hidden="true" focusable="false" />
        </span>
      </button>

      {open && (
        <div className="type-dropdown__menu" role="menu" onKeyDown={onMenuKeyDown}>
          {OPTIONS.map((option, index) => {
            const isSelected = option.id === selected.id;
            return (
              <React.Fragment key={option.id}>
                <button
                  type="button"
                  role="menuitemradio"
                  aria-checked={isSelected}
                  ref={(node) => { optionRefs.current[index] = node; }}
                  className={`type-dropdown__item${isSelected ? ' type-dropdown__item--selected' : ''}`}
                  onClick={() => choose(option)}
                >
                  {option.label}
                </button>
                {option.id === ALL_TYPES && <span className="type-dropdown__divider" role="separator" />}
              </React.Fragment>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MessageTypeDropdown;
