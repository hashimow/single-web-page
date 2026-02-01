import { useState } from "react";

function AddProduct() {
  const [name, setName] = useState("");
  const [origin, setOrigin] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("http://localhost:3000/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        origin,
        price: Number(price)
      })
    });

    setName("");
    setOrigin("");
    setPrice("");
  };

  return (
    <div className="page">
      <h1>Add Product</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <input
          placeholder="Origin"
          value={origin}
          onChange={e => setOrigin(e.target.value)}
        />

        <input
          placeholder="Price"
          value={price}
          onChange={e => setPrice(e.target.value)}
        />

        <button>Add</button>
      </form>
    </div>
  );
}

export default AddProduct;
