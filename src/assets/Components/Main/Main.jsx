import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./main.css";

function Home() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate(); // ✅ DÜZGÜN AD

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  const goToDetail = (id) => {
    navigate(`/product/${id}`);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Products</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))",
          gap: "20px",
        }}
      >
        {products.map((p) => (
          <div
            className="txt-cont"
            key={p.id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              borderRadius: "8px",
            }}
          >
            <div className="card">
              <img className="card-img" src={p.image} alt={p.title} />

              <h3>{p.title}</h3>
              <p>${p.price}</p>

              <div className="upper-txt">
                <div
                  style={{ marginTop: "8px", color: "red", fontSize: "14px" }}
                >
                  {"★".repeat(Math.round(p.rating.rate))} Reviews (
                  {p.rating.count})
                </div>

                <button className="red-btn" onClick={() => goToDetail(p.id)}>
                  Detail
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
