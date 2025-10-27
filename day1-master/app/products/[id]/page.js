export async function generateStaticParams() {
  const res = await fetch("https://dummyjson.com/products?limit=20");
  const data = await res.json();

  return data.products.map((product) => ({
    id: product.id.toString(),
  }));
}

export default async function ProductDetails({ params }) {
const { id } = await params;
  const res = await fetch(`https://dummyjson.com/products/${id}`, { cache: "no-store" });

  if (!res.ok) {
    return <h1 className="text-center text-2xl mt-10">Product Not Found</h1>;
  }

  const product = await res.json();

  return (
    <div className="p-8 flex flex-col md:flex-row gap-8">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-full md:w-1/2 rounded-lg"
      />
      <div className="flex-1">
        <h1 className="text-3xl font-bold mb-4">{product.title}</h1>
        <p className="mb-2 text-gray-700">{product.description}</p>
        <p className="font-semibold text-lg">${product.price}</p>
      </div>
    </div>
  );
}
