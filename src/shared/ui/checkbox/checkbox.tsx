import style from "./checkbox.module.css";
import type { FC } from "react";

type CheckboxType = "done" | "remove";

type CheckboxProps = {
  checkboxType: CheckboxType;
  isChecked?: boolean;
  disabled?: boolean;
  label: string;
  onChange?: (checked: boolean) => void;
};

export const Checkbox: FC<CheckboxProps> = ({
  checkboxType,
  isChecked,
  disabled,
  label,
  onChange,
}) => {
  return (
    <label
      className={`${style.checkbox} ${checkboxType === "remove" ? style.checkbox_remove : ""}`}
    >
      <input
        type={"checkbox"}
        checked={isChecked}
        onChange={(e) => onChange?.(e.target.checked)}
        disabled={disabled}
      />
      <span className={`${style.checkbox_icon}`}></span>
      <span className={`${style.checkbox_label}`}>{label}</span>
    </label>
  );
};
