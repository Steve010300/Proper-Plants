import { useState } from "react";
import plantList from "./data"
// components 
import PlantList from "./plants/Plantlist";
import Cart from "./cart/Cart";
// Styles
import "./app.css"



export default function App() {
  const [plants] = useState(plantList);
  const [cart, setCart] = useState([]);


const addToCart = (plant) => {
  const existingItem = cart.find((item) => item.id === plant.id);

  if (existingItem) {
    setCart(
      cart.map((item) =>
        item.id === plant.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  } else {
    setCart ([...cart, { ...plant, quantity: 1}]);
  }
};



  //   if (cart.length === 0) {
//     setCart([{ ...plant, quantity: 1 }]);
//     return;
//   }

  
// //  [...cart, {...plant, qauntity: 1 }]
// const newCart = cart.map((item) => {
//   if (item.id === plant.id) {
//     return { ...plant, quantity: item.quantity + 1 };
//   } else {
//     return { ...plant, quantity: 1 }
//   }
// });

//   setCart(newCart);
// };

const removeFromCart = (itemToRemove) => {
  setCart(
    cart
    .map((item) =>
      item.id === itemToRemove.id
        ? { ...item, quantity: item.quantity - 1}
        : item,
    )
    .filter((item) => item.quantity > 0),
  );
};

  return (
  <>
    <h1>Proper Plants</h1>
    <main className="plantShop">   
      <PlantList items={plants} addToCart={addToCart} />
      <Cart 
      cart={cart} 
      removeFromCart={removeFromCart}
      addToCart={addToCart}
      />;
    </main> 
  </>
  );
}
 