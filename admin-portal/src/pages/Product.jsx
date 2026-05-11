import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function Product() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [price, setPrice] = useState("");

  // GET ONE PRODUCT
  useEffect(() => {
    fetch(`http://localhost:3001/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setPrice(data.price);
      });
  }, [id]);

  // UPDATE PRICE (PATCH)
  function updatePrice() {
    fetch(`http://localhost:3001/products/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ price }),
    });
  }

  // DELETE PRODUCT
  function deleteProduct() {
    fetch(`http://localhost:3001/products/${id}`, {
      method: "DELETE",
    }).then(() => navigate("/"));
  }

  if (!product) return <p>Loading...</p>;

  return (
    <div>
      <h1>{product.name}</h1>

      <p>Price: ${product.price}</p>

      <input
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <button onClick={updatePrice}>Update Price</button>
      <button onClick={deleteProduct}>Delete</button>
    </div>
  );
}

export default Product;