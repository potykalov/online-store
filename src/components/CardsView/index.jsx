/* CardsView (без состояния): 
отвечает за хранение товаров в видеосетях. 
Получает массив товаров и отрисовывает их 
с помощью компонента ShopCard. */

import "./CardsView.css";
import Shopcard from "../ShopCard";

export default function CardsView({ cards }) {
  return (
    <ul className="gallery">
      {cards.map((card, i) => (
        <Shopcard key={i} card={card} />
      ))}
    </ul>
  );
}
