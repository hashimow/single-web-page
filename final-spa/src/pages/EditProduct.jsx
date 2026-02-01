import { useParams } from "react-router-dom";
import { useState } from "react";

function EditProduct() {
  const { id } = useParams();
  const [price, setPrice] = useState("");

  const updatePrice = () => {
    fetch(`http://localhost:3000/products/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ price: Number(price) })
    });
  };

  return (
    <div className="page">
      <h1>Edit Product Price</h1>

      <input
        placeholder="New price"
        value={price}
        onChange={e => setPrice(e.target.value)}
      />

      <button onClick={updatePrice}>Update</button>
    </div>
  );
}

export default EditProduct;
