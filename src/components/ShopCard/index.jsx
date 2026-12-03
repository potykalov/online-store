/* ShopCard (компоненты без состояния):
происходит отрисовка одного товара в формате карточек 
и следующей очереди соответственно. */

import "./ShopCard.css";

export default function ShopCard({ card }) {
  console.log(card);

  return (
    <li className="gallery__item">
      <div className="card">
        <h2 className="card__title">{card.name}</h2>
        <span className="card__color">{card.color}</span>
        <img className="card__image" src={card.img} alt="" />
        <div className="card__purchase">
          <span className="card__price">{card.price}</span>
          <button className="btn" type="button">
            Add to cart
          </button>
        </div>
      </div>
    </li>
  );
}
