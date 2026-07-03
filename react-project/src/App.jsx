import "./App.css";

function App() {
  const products = [
    { id: 101, title: "Apple iPhone 15", price: 285000, status: true },
    { id: 102, title: "Samsung Galaxy S24", price: 245000, status: true },
    { id: 103, title: "Dell XPS 13 Laptop", price: 395000, status: false },
    { id: 104, title: "Sony WH-1000XM5 Headphones", price: 98000, status: true },
    { id: 105, title: "Apple Watch Series 9", price: 145000, status: true },
    { id: 106, title: "LG 55-inch 4K Smart TV", price: 210000, status: false },
    { id: 107, title: "Canon EOS R50 Camera", price: 235000, status: true },
    { id: 108, title: "Logitech MX Master 3S Mouse", price: 32000, status: true },
  ];

  const averagePrice =
    products.reduce((sum, item) => sum + item.price, 0) / products.length;

  return (
    <div style={{ padding: "20px" }}>
      {/* 1 */}
      <h2>1. Price Low to High</h2>
      { [...products]
        .sort((a, b) => a.price - b.price)
        .map((item) => (
          <p key={item.id}>
            {item.title} - Rs. {item.price}
          </p>
        ))}

      <hr />

      {/* 2 */}
      <h2>2. Price Greater than 45000 (High to Low)</h2>
      {products
        .filter((item) => item.price > 45000)
        .sort((a, b) => b.price - a.price)
        .map((item) => (
          <p key={item.id}>
            {item.title} - Rs. {item.price}
          </p>
        ))}

      <hr />

      {/* 3 */}
      <h2>3. Price Increased by 10%</h2>
      {products.map((item) => (
        <p key={item.id}>
          {item.title} - Rs. {(item.price * 1.1).toFixed(0)}
        </p>
      ))}

      <hr />

      {/* 4 */}
      <h2>4. Product Name Starts with A</h2>
      {products
        .filter((item) => item.title.toLowerCase().startsWith("a"))
        .map((item) => (
          <p key={item.id}>
            {item.title} - Rs. {item.price}
          </p>
        ))}

      <hr />

      {/* 5 */}
      <h2>5. Top 3 Expensive Products</h2>
      {[...products]
        .sort((a, b) => b.price - a.price)
        .slice(0, 3)
        .map((item) => (
          <p key={item.id}>
            {item.title} - Rs. {item.price}
          </p>
        ))}

      <hr />

      {/* 6 */}
      <h2>6. Above Average / Below Average</h2>
      {products.map((item) => (
        <p key={item.id}>
          {item.title} - Rs. {item.price} -
          <strong>
            {" "}
            {item.price >= averagePrice
              ? "Above Average"
              : "Below Average"}
          </strong>
        </p>
      ))}
    </div>
  );
}

export default App;