import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/c/8cd9-94b7-4b53-8075")
      .then((res) => res.json())
      .then((data) => {
        console.table(
  data.products.map((product) => ({
    name: product.title,
    image: product.thumbnail,
  }))
);
        setProducts(data.products);
      })
      .catch((error) => {
        console.log("Error:", error);
      });
  }, []);

  return (
    <section className="products-page">
      <h1>Our Collection</h1>

      <div className="products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

