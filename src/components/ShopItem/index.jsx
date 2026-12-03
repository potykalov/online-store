/* ShopItem (компоненты без состояния): 
происходит отрисовка одного товара в формате списка 
и следующей очереди соответственно. */

import "./ShopItem.css";

export default function ShopItem({ item }) {
  return (
    <>
      <div className="item">
        <img className="item__image" src={item.img} alt="" />
        <h2>{item.name}</h2>
        <span className="item__color">{item.color}</span>
        <span className="item__price">{item.price}</span>
        <button className="btn" type="button">
          Add to cart
        </button>
      </div>
    </>
  );
}
