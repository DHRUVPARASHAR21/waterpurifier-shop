import Link from "next/link";

interface Product {
  _id: string;
  title: string;
  price: number;
  imageUrl?: string;
}

export default async function ProductsPage() {
  const res = await fetch("http://localhost:5000/api/products", {
    cache: "no-store",
  });

  const products: Product[] = await res.json();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Products</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <Link
            key={p._id}
            href={`/products/${p._id}`}
            className="border rounded-lg p-4 bg-white shadow hover:shadow-lg transition"
          >
            {p.imageUrl && (
              <img
                src={p.imageUrl}
                alt={p.title}
                className="w-full h-48 object-cover rounded"
              />
            )}

            <h2 className="text-xl font-semibold mt-2">{p.title}</h2>
            <p className="text-gray-600 mt-1">₹{p.price}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
