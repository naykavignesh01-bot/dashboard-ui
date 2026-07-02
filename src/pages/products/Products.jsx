import { useMemo, useState } from "react";
import "./Products.css";

const products = [
  {
    id: 1,
    name: "iPhone 16 Pro",
    category: "Smartphones",
    price: 119900,
    stock: "In Stock",
  },
  {
    id: 2,
    name: "Samsung Galaxy S25 Ultra",
    category: "Smartphones",
    price: 129999,
    stock: "In Stock",
  },
  {
    id: 3,
    name: "Google Pixel 9 Pro",
    category: "Smartphones",
    price: 109999,
    stock: "Limited",
  },
  {
    id: 4,
    name: "OnePlus 13",
    category: "Smartphones",
    price: 69999,
    stock: "In Stock",
  },
  {
    id: 5,
    name: "MacBook Air M3",
    category: "Laptops",
    price: 114900,
    stock: "In Stock",
  },
  {
    id: 6,
    name: "Dell XPS 13",
    category: "Laptops",
    price: 139999,
    stock: "Limited",
  },
  {
    id: 7,
    name: "ASUS ROG Zephyrus G16",
    category: "Laptops",
    price: 179999,
    stock: "In Stock",
  },
  {
    id: 8,
    name: "Lenovo ThinkPad X1 Carbon",
    category: "Laptops",
    price: 149999,
    stock: "In Stock",
  },
  {
    id: 9,
    name: "Sony WH-1000XM5",
    category: "Audio",
    price: 29990,
    stock: "In Stock",
  },
  {
    id: 10,
    name: "Apple AirPods Pro",
    category: "Audio",
    price: 24900,
    stock: "Limited",
  },
  {
    id: 11,
    name: "JBL Flip 6",
    category: "Audio",
    price: 11999,
    stock: "In Stock",
  },
  {
    id: 12,
    name: "Apple Watch Series 10",
    category: "Smart Devices",
    price: 46900,
    stock: "In Stock",
  },
  {
    id: 13,
    name: "Galaxy Watch Ultra",
    category: "Smart Devices",
    price: 59999,
    stock: "Limited",
  },
  {
    id: 14,
    name: "Amazon Echo Dot",
    category: "Smart Devices",
    price: 5499,
    stock: "In Stock",
  },
  {
    id: 15,
    name: "PlayStation 5 Slim",
    category: "Gaming",
    price: 54990,
    stock: "In Stock",
  },
  {
    id: 16,
    name: "Xbox Series X",
    category: "Gaming",
    price: 55990,
    stock: "Limited",
  },
  {
    id: 17,
    name: "Logitech G Pro X Headset",
    category: "Gaming",
    price: 10995,
    stock: "In Stock",
  },
  {
    id: 18,
    name: "Xbox Wireless Controller",
    category: "Gaming",
    price: 5990,
    stock: "In Stock",
  },
  {
    id: 19,
    name: "Logitech MX Master 3S",
    category: "Accessories",
    price: 9995,
    stock: "In Stock",
  },
  {
    id: 20,
    name: "Keychron K2 Keyboard",
    category: "Accessories",
    price: 8499,
    stock: "Limited",
  },
  {
    id: 21,
    name: "Samsung T7 Portable SSD",
    category: "Accessories",
    price: 8999,
    stock: "In Stock",
  },
];

export default function Products() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || product.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  const totalProducts = products.length;
  const totalCategories = [...new Set(products.map((p) => p.category))].length;
  const inStock = products.filter((p) => p.stock === "In Stock").length;

  return (
    <div className="products-page">
      <h1>Products</h1>

      <div className="products-summary">
        <div className="summary-card">
          <h3>{totalProducts}</h3>
          <p>Total Products</p>
        </div>

        <div className="summary-card">
          <h3>{totalCategories}</h3>
          <p>Categories</p>
        </div>

        <div className="summary-card">
          <h3>{inStock}</h3>
          <p>In Stock</p>
        </div>
      </div>

      <div className="products-toolbar">
        <input
          type="text"
          placeholder="Search product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>All</option>
          <option>Smartphones</option>
          <option>Laptops</option>
          <option>Audio</option>
          <option>Smart Devices</option>
          <option>Gaming</option>
          <option>Accessories</option>
        </select>
      </div>

            <div className="products-table">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
            </tr>
          </thead>

          <tbody>
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td>{product.id}</td>

                  <td>{product.name}</td>

                  <td>
                    <span className="category-badge">
                      {product.category}
                    </span>
                  </td>

                  <td className="price">
                    ₹{product.price.toLocaleString("en-IN")}
                  </td>

                  <td>
                    <span
                      className={
                        product.stock === "In Stock"
                          ? "stock in-stock"
                          : "stock limited"
                      }
                    >
                      {product.stock}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  style={{
                    textAlign: "center",
                    padding: "25px",
                    fontWeight: "600",
                  }}
                >
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}