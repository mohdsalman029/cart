import { Purchase } from "./Purchase";
import { ShowDetails } from "./ShowDetails";
import style from "./css/Bottom.module.css";

export const Bottom = ({}) => {
  return (
    <div className={style.bottom}>
      <ShowDetails />
      <Purchase />
    </div>
  );
};
