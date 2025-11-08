import { InputFields } from "./InputField";
import style from "./css/Header.module.css";

export const Header = ({}) => {
  return (
    <div className={style.header}>
      <InputFields />
    </div>
  );
};
