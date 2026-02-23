"use client";

import { useRouter, useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    async function loadProduct() {
      const token = typeof window !== "undefined" ? localStorage.getItem("access_token") : null;
      const res = await fetch(
        `http://localhost:3000/productline/find/${params.id}`,
        {
          method: "GET",
          headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        cache: "no-store",
        }
      );
      const data = await res.json();

      setTitle(data.title);
      setDescription(data.description);
      setPrice(data.price);
    }

    loadProduct();
  }, [params.id]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const token = typeof window !== "undefined" ? localStorage.getItem("access_token") : null;
    await fetch(`http://localhost:3000/productline/update/${params.id}`, {
      method: "PUT",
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
    <div style={{ padding: 40 }}>
      <h2>Edit Product</h2>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 10,
          maxWidth: 400,
        }}
      >
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
        />

        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
        />

        <input
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Price"
        />

        <button type="submit">Update Product</button>
      </form>
    </div>
  );
}