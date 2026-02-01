import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page">
      <h1>Products</h1>

      <input
        placeholder="Search product"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {filteredProducts.map(product => (
        <div key={product.id} className="card">
          <h3>{product.name}</h3>
          <p>Origin: {product.origin}</p>
          <p>Price: ${product.price}</p>
          <Link to={`/edit/${product.id}`}>Edit</Link>
        </div>
      ))}
    </div>
  );
}

export default Products;
