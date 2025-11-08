import { useState } from "react";
import { Bottom } from "./Bottom";
import { Header } from "./Header";
import style from "./css/Cart.module.css";

export const Cart = () => {
  const [newItem, setNewItem] = useState();

  return (
    <div className={style.cart}>
      <Header />
      <Bottom />
    </div>
  );
};
