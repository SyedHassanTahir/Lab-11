import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        Product Store
      </h1>

      {loading && (
        <p className="text-center text-xl">
          Loading...
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="border p-4 rounded shadow hover:shadow-lg transition-shadow"
          >
            <img
              src={product.image}
              alt={product.title}
              className="h-40 mx-auto mb-4 object-contain"
            />
            <h2 className="font-semibold text-gray-800 mb-2">
              {product.title}
            </h2>
            <p className="text-lg font-bold text-green-600">
              ${product.price}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
