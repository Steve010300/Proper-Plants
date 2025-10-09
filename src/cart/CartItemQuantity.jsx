export default function CartItemQuantity({ item, removeFromCart, addToCart }) {
  return (
    <section className="cart-item-quantity">
       <button onClick={() => removeFromCart(item)}>-</button>
       <span>{item.quantity}</span>
       <button onClick={() => addToCart(item)}>+</button>
    </section>
  );
} 