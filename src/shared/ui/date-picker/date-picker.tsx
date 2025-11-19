import React, { useState } from "react";
import "react-day-picker/dist/style.css";
import "./date-picker.css";
import { DayPicker } from "react-day-picker";
import { ru } from "date-fns/locale";
import Button from "../Button/Button.tsx";
import CalendarIcon from "../../../public/assets/icons/calendar.svg?react";

export interface DayPickerUIProps {
  date?: Date | null;
  onChange?: (date: Date | null) => void;
  helperText?: string;
  error?: boolean;
}

export const DayPickerUI: React.FC<DayPickerUIProps> = ({
  date,
  onChange,
  helperText,
  error,
}) => {
  const [open, setOpen] = useState(false);
  const [tempDate, setTempDate] = useState<Date | null>(date ?? null);

  const handleConfirm = () => {
    onChange?.(tempDate);
    setOpen(false);
  };

  const handleCancel = () => {
    setTempDate(date ?? null);
    setOpen(false);
  };

  return (
    <div className={`day-picker-wrapper ${error ? "error" : ""}`}>
      <div className={"day-picker-container"}>
        <input
          readOnly
          value={tempDate ? tempDate.toLocaleDateString("ru-RU") : ""}
          placeholder={"дд.мм.гггг"}
          onClick={() => setOpen(!open)}
          className={"day-picker-input"}
        />
        <CalendarIcon />
      </div>
      {open && (
        <div className="day-picker-popup">
          <DayPicker
            mode="single"
            selected={tempDate || undefined}
            onSelect={setTempDate}
            locale={ru}
            required
            hideNavigation
            captionLayout={"dropdown"}
            showOutsideDays={true}
            startMonth={new Date(1980, 0, 1)}
            endMonth={new Date()}
          />
          <div className="day-picker-footer">
            <Button
              text={"Отменить"}
              color={"secondary"}
              onClick={handleCancel}
            />
            <Button
              text={"Выбрать"}
              color={"primary"}
              onClick={handleConfirm}
            />
          </div>
        </div>
      )}
      {helperText && (
        <span
          className={`day-picker-helperText ${error ? "day-picker-errorText" : ""}`}
        >
          {helperText}
        </span>
      )}
    </div>
  );
};
