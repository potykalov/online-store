/* Store (компонент с состоянием): 
основной компонент, который управляет логикой приложения. 
Он хранит в себе состояние (выбранный вид отображения) 
и решает, какой из компонентов — CardsView или ListView — 
- должен быть отрендерен. */

import { Component } from "react";
import IconSwitch from "./IconSwitch";
import ListView from "./ListView";
import CardsView from "./CardsView";

export default class Store extends Component {
  state = { view: "view_list" };
  products = [
    {
      name: "Nike Metcon 2",
      price: "130",
      color: "red",
      img: "/1.jpg",
    },
    {
      name: "Nike Metcon 2",
      price: "130",
      color: "green",
      img: "/2.jpg",
    },
    {
      name: "Nike Metcon 2",
      price: "130",
      color: "blue",
      img: "/3.jpg",
    },
    {
      name: "Nike Metcon 2",
      price: "130",
      color: "black",
      img: "/4.jpg",
    },
    {
      name: "Nike free run",
      price: "170",
      color: "black",
      img: "/7.jpg",
    },
    {
      name: "Nike Metcon 3",
      price: "150",
      color: "green",
      img: "/5.jpg",
    },
  ];

  onSwitch = () => {
    this.setState({
      view: this.state.view === "view_list" ? "view_module" : "view_list",
    });
  };

  render() {
    return (
      <>
        <IconSwitch icon={this.state.view} onSwitch={this.onSwitch} />
        {this.state.view === "view_list" ? (
          <CardsView cards={this.products} />
        ) : (
          <ListView items={this.products} />
        )}
      </>
    );
  }
}
