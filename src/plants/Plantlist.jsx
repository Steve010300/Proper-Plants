import PlantCard from "./Plantcard";

export default function Plantlist ({ items, addToCart }) {
  return (
    <section className="plants">
      <h2>Plants</h2>
      <ul>
      {items.map((item) => {
          return <PlantCard key={item.id} plant={item} addToCart={addToCart} />;
      })}
      </ul>
    </section>
  );
}