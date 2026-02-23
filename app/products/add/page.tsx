"use client";

import { useRouter } from "next/navigation";
import React, { useState } from "react";

export default function AddProductPage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
  
    const token = typeof window !== "undefined" ? localStorage.getItem("access_token") : null;
    await fetch("http://localhost:3000/productline/add", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}`, },
      body: JSON.stringify({
        title,
        description,
        price: Number(price),
      }),
    });

    router.push("/products");
  }

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Add Product</h1>

      <form onSubmit={handleSubmit} style={formStyle}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={inputStyle}
          required
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={inputStyle}
          required
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={inputStyle}
          required
        />

        <button type="submit" style={submitStyle}>
          Save Product
        </button>
      </form>
    </div>
  );
}

/* -------- Styles -------- */

const containerStyle: React.CSSProperties = {
  padding: "40px",
  minHeight: "100vh",
  background: "#f8fafc",
  fontFamily: "Segoe UI, sans-serif",
};

const titleStyle: React.CSSProperties = {
  fontSize: "28px",
  fontWeight: "bold",
  marginBottom: "20px",
};

const formStyle: React.CSSProperties = {
  background: "white",
  padding: "30px",
  borderRadius: "12px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
  maxWidth: "500px",
  display: "flex",
  flexDirection: "column",
  gap: "15px",
};

const inputStyle: React.CSSProperties = {
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #cbd5e1",
  fontSize: "14px",
};

const submitStyle: React.CSSProperties = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "12px",
  borderRadius: "8px",
  fontWeight: "600",
  cursor: "pointer",
};