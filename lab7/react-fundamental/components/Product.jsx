
import { useEffect, useState } from "react";

const Products = () => {
  const [products, setProducts] = useState([]);
  const loadProducts = async () => {
    try {
      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();
      setProducts(data.products);
    } catch (error) {
      console.log("Error:", error);
    }
  };
  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-8">Our Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-white p-4 rounded-xl shadow-md">
            <img src={product.thumbnail} alt={product.title} className="w-full h-48 object-contain" />
            <h2 className="text-xl font-bold mt-3">{product.title}</h2>
            <p className="text-gray-500">{product.category}</p>
            <p className="text-gray-700 mt-2">{product.description}</p>
            <p className="text-2xl font-bold text-green-600 mt-3">${product.price}</p>
            <p className="text-yellow-500 mt-2">★ {product.rating}</p>
            <button className="w-full bg-blue-600 text-white py-2 rounded-lg mt-4 hover:bg-blue-700">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Products;
