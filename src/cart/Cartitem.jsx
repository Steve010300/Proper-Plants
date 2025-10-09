import CartItemQuantity from "./CartItemQuantity";

export default function CartItem ({ item, removeFromCart, addToCart }) {
  return (
    <section className="cart-item">
      <p>
        {item.image} {item.name}
      </p>
    <CartItemQuantity
      item={item}
      removeFromCart={removeFromCart}
      addToCart={addToCart}
    />
    </section>
 );
}