"use client";

import React from "react";
import ProductCard from "./ProductCard";

const products = [
  {
    id: "1",
    name: "Royal Bloom",
    description: "A captivating blend of jasmine and rose, fit for a queen.",
    price: "$79.99",
    imageUrl: "/placeholder.svg",
  },
  {
    id: "2",
    name: "Golden Elixir",
    description: "Rich and warm notes of amber and vanilla, a truly luxurious scent.",
    price: "$89.99",
    imageUrl: "/placeholder.svg",
  },
  {
    id: "3",
    name: "Velvet Night",
    description: "Mysterious and elegant, with hints of blackcurrant and musk.",
    price: "$74.99",
    imageUrl: "/placeholder.svg",
  },
  {
    id: "4",
    name: "Morning Dew",
    description: "Fresh and invigorating, a delicate mix of citrus and green tea.",
    price: "$69.99",
    imageUrl: "/placeholder.svg",
  },
];

const ProductGrid = () => {
  return (
    <section className="container py-12">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">Our Exquisite Collection</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            description={product.description}
            price={product.price}
            imageUrl={product.imageUrl}
          />
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;