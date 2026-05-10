import axios from "axios";
import react, { useEffect, useState } from "react";

export default function Example() {
  const [products, setProduct] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const GetProduct = async () => {
         setLoading(true);
      try {
        const res = await axios.get("https://dummyjson.com/products");
        setProduct(res.data.products);
      } catch (error) {
        console.log(error.message);
      }
    };
    GetProduct();
  }, []);
  if(error){<p>{error.message}...</p>}
  if(loading){<p>Loading....</p>}

  return (
    <div className="bg-white">
      <h1 className="text-3xl text-center m-4">Product List</h1>
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
        <h2 className="sr-only">Products</h2>

        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
          {products.map((product) => (
            <a key={product.id} href={product.href} className="group">
              <p className="aspect-square w-full rounded-lg bg-gray-200 object-cover group-hover:opacity-75 xl:aspect-7/8">
              {product.description}
              </p>
            
              <h3 className="mt-4 text-sm text-gray-700">{product.title}</h3>
              <p className="mt-1 text-lg font-medium text-gray-900">
                {product.price}
              </p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
