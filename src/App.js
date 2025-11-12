import React, { useState } from "react";
import "./App.css";

import idli from "./Assets/sambar-idli.jpg";
import dosa from "./Assets/dosa.jpg";
import vada from "./Assets/vada.jpg";
import sambarRice from "./Assets/sambar-rice.jpg";
import curdRice from "./Assets/curd-rice.jpg";
import pongal from "./Assets/pongal.jpg";
import chicken from "./Assets/chicken.jpg";
import parotta from "./Assets/parotta.jpg";
import coffee from "./Assets/coffe.jpg";
import chickenbiryani from "./Assets/chickenbiryani.png";
import waterbottle from "./Assets/water-bottle.png";

const MENU_DATA = [
  { id: 1, name: "Idli Sambar", category: "Breakfast", price: 40, img: idli },
  { id: 2, name: "Masala Dosa", category: "Breakfast", price: 60, img: dosa },
  { id: 3, name: "Garelu", category: "Breakfast", price: 45, img: vada },
  { id: 4, name: "Sambar Rice", category: "Lunch", price: 80, img: sambarRice },
  { id: 5, name: "Curd Rice", category: "Lunch", price: 70, img: curdRice },
  { id: 6, name: "Kattu Pongal", category: "Breakfast", price: 55, img: pongal },
  { id: 7, name: "Chicken Chettinad", category: "Dinner", price: 160, img: chicken },
  { id: 8, name: "Parotta with Kurma", category: "Dinner", price: 100, img: parotta },
  { id: 9, name: "Filter Coffee", category: "Beverage", price: 30, img: coffee },
  { id: 10, name: "Chicken-biryani", category: "Lunch", price: 230, img: chickenbiryani },
  { id: 11, name: "Water-Bottle 1Liter", category: "Beverage", price: 20, img: waterbottle },
  
];

function App() {

  const [menu, setMenu] = useState(MENU_DATA);
  const [category, setCategory] = useState("All");

  const categories = ["All", ...new Set(MENU_DATA.map((item) => item.category))];

  const filterMenu = (cat) => {
    setCategory(cat);
    if (cat === "All") setMenu(MENU_DATA);
    else setMenu(MENU_DATA.filter((item) => item.category === cat));
  };

  return (
    <div className="app-container">
      <h1>Hungery Restaurant Menu</h1>
      <div className="buttons">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => filterMenu(cat)}
            className={category === cat ? "active" : ""}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="menu-container">
        {menu.map((item) => (
          <div className="card" key={item.id}>
            <img src={item.img} alt={item.name} />
            <h3>{item.name}</h3>
            {/* <p>{item.category}</p> */}
            <span>₹{item.price}</span>
            <button key={item.id}>Take this!</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
