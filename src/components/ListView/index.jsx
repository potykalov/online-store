/* ListView (компонент без состояния): 
отвечает за хранение товаров в виде списка. 
Получает массив товаров и отрисовывает их 
с помощью компонента ShopItem. */

import "./ListView.css";
import Shopitem from "../ShopItem";

export default function ListView({ items }) {
  return (
    <ul className="gallery--list">
      {items.map((item, i) => (
        <Shopitem key={i} item={item} />
      ))}
    </ul>
  );
}
