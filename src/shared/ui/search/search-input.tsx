import type { FC } from "react";
import style from "./search-input.module.css";
import SearchIcon from "../../../public/assets/icons/search.svg?react";
import Cross from "../../../public/assets/icons/cross.svg?react";
interface SearchInputUIProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export const SearchInput: FC<SearchInputUIProps> = ({
  value,
  onChange,
  error,
}: SearchInputUIProps) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };
  return (
    <div className={style.wrapper}>
      <div className={style.inputWrapper}>
        <SearchIcon className={style.icon} />
        <input
          type="search"
          placeholder="Искать навык"
          name="skillSearch"
          value={value}
          onChange={handleChange}
          className={`${style.input} ${error ? style.inputError : ''}`}
        />
      </div>
      {value && (
        <button className={style.button} onClick={() => onChange("")}>
          <Cross className={style.icon} />
        </button>
      )}
    </div>
  );
};
