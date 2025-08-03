import { useEffect, useState } from 'react';
import axios from 'axios';

type Product = {
  id: number;
  title: string;
  image: string;
};

const Home = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    axios.get('https://fakestoreapi.com/products').then((res) => setProducts(res.data));
  }, []);

  return (
    <div>
      <h2 className="mb-4 text-2xl font-bold text-center">Home Page</h2>
      
      <div className="grid gap-4 md:grid-cols-3">
        {products.slice(0, 6).map((p) => (
          <div key={p.id} className="p-4 text-black bg-white rounded shadow">
            <img src={p.image} alt={p.title} className="object-contain h-32 mx-auto" />
            <p className="mt-2 font-semibold">{p.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;

