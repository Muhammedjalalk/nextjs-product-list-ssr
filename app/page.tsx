export default async function Home() {
  const res = await fetch("https://fakestoreapi.com/products", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }

  const products = await res.json();

  return (
    <div className="container">
      <h1>Product List</h1>

      <div className="products">
        {products.map((product) => (
          <div key={product.id} className="card">
            <img
              src={product.image}
              alt={product.title}
              width="150"
              height="180"
            />

            <h3>{product.title}</h3>

            <p>${product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}