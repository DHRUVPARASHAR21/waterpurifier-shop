export default function Home() {
  return (
    <div className="text-center py-20">
      <h1 className="text-4xl font-bold text-blue-600">
        Welcome to Water Purifier Store
      </h1>
      <p className="text-gray-600 mt-4 text-lg">
        Premium RO Water Purifiers, Filters & Expert Services.
      </p>

      <div className="mt-8">
        <a
          href="/products"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold"
        >
          Browse Products
        </a>
      </div>
    </div>
  );
}
