
import Link from "next/link";
import React from "react";

type Product = {
  id: string;
  title: string;
  description: string;
  price: number;
};


async function getProducts(): Promise<Product[]> {
  const token = typeof window !== "undefined" ? localStorage.getItem("access_token") : null;

  const res = await fetch("http://localhost:3000/productline/findAll", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Failed to fetch products");

  return res.json();
}

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div style={containerStyle}>
      <div style={headerRow}>
        <h1 style={titleStyle}>Products</h1>

        <Link href="/products/add">
          <button style={addButtonStyle}>+ Add Product</button>
        </Link>
      </div>

      <div style={tableWrapper}>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>Actions</th>
              <th style={thStyle}>ID</th>
              <th style={thStyle}>Title</th>
              <th style={thStyle}>Description</th>
              <th style={thStyle}>Price ($)</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p) => (
              <tr key={p.id} style={trStyle}>
                <td style={tdStyle}>
                  <Link href={`/products/edit/${p.id}`}>
                    <span style={editLinkStyle}>Edit</span>
                  </Link>

                  <span style={{ margin: "0 8px" }}>|</span>

                  <Link href={`/products/delete/${p.id}`}>
                    <span style={deleteLinkStyle}>Delete</span>
                  </Link>
                </td>

                <td style={tdStyle}>{p.id}</td>
                <td style={tdStyle}>{p.title}</td>
                <td style={tdStyle}>{p.description}</td>
                <td style={priceStyle}>{p.price.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* -------- Styles -------- */

const containerStyle: React.CSSProperties = {
  padding: "40px",
  background: "#f8fafc",
  minHeight: "100vh",
  fontFamily: "Segoe UI, sans-serif",
};

const headerRow: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "20px",
};

const titleStyle: React.CSSProperties = {
  fontSize: "30px",
  fontWeight: "bold",
};

const addButtonStyle: React.CSSProperties = {
  background: "#16a34a",
  color: "white",
  border: "none",
  padding: "12px 18px",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "600",
};

const tableWrapper: React.CSSProperties = {
  background: "white",
  borderRadius: "12px",
  padding: "20px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
};

const tableStyle: React.CSSProperties = {
  width: "100%",
  borderCollapse: "collapse",
};

const thStyle: React.CSSProperties = {
  background: "#2563eb",
  color: "white",
  padding: "14px",
  textAlign: "left",
};

const tdStyle: React.CSSProperties = {
  padding: "14px",
  borderBottom: "1px solid #e2e8f0",
};

const priceStyle: React.CSSProperties = {
  padding: "14px",
  borderBottom: "1px solid #e2e8f0",
  fontWeight: "600",
  color: "#059669",
};

const trStyle: React.CSSProperties = {
  transition: "background 0.2s",
};

const editLinkStyle: React.CSSProperties = {
  color: "#2563eb",
  fontWeight: 600,
  cursor: "pointer",
};

const deleteLinkStyle: React.CSSProperties = {
  color: "#dc2626",
  fontWeight: 600,
  cursor: "pointer",
};