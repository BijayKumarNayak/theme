
type Product = {
  id: number;
  title: string;
  image: string;
};

type CardProps = {
  products: Product[];
};
const Card = ({ products }: CardProps) => {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {products.slice(0, 6).map((p: any) => (
        <div key={p.id} className="p-4 text-black bg-white rounded shadow">
          <img src={p.image} alt={p.title} className="object-contain h-32 mx-auto" />
          <p className="mt-2 font-semibold">{p.title}</p>
        </div>
      ))}
    </div>
  )
}

export default Card
