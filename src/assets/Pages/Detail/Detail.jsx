import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import Footer from "../../Components/Footer/Footer";

const Detail = () => {
  const { id } = useParams(); // достаём id из URL
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  if (!product) {
    return <h2 style={{ padding: "20px" }}>Loading...</h2>;
  }
  <Footer></Footer>
  return (
    <div style={{ padding: "20px" }}>
      <h1>{product.title}</h1>
      <img src={product.image} alt={product.title} width="250" />
      <p><b>Цена:</b> ${product.price}</p>
      <p><b>Описание:</b> {product.description}</p>
      <p><b>Категория:</b> {product.category}</p>

      <Link to="/" style={{ display: "inline-block", marginTop: "20px", color: "blue" }}>
        ⬅ Back to Home
      </Link>
    </div>
  );
};

export default Detail;
