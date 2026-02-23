"use client";

import { useRouter, useParams } from "next/navigation";
import { useEffect } from "react";

export default function DeleteProductPage() {
  const router = useRouter();
  const params = useParams();

  useEffect(() => {
    async function deleteProduct() {
      const token = typeof window !== "undefined" ? localStorage.getItem("access_token") : null;
      await fetch(`http://localhost:3000/productline/delete/${params.id}`, {
        method: "DELETE",
        headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
    },
    cache: "no-store",
      });

      router.push("/products");
    }

    deleteProduct();
  }, [params.id, router]);

  return <p style={{ padding: 40 }}>Deleting product...</p>;
}