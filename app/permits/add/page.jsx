"use client";

import { useRouter } from "next/navigation";
import React, { useState } from "react";

export default function AddProductPage() {
  const router = useRouter();

  const [citizenId, setCitizenId] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [permitType, setPermitType] = useState("");


  async function handleSubmit(e) {
    e.preventDefault();
  
    const token = typeof window !== "undefined" ? localStorage.getItem("access_token") : null;
    await fetch("http://localhost:3000/permits/add", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}`, },
      body: JSON.stringify({
        citizenId,
        businessName,
        permitType,
      }),
    });

    router.push("/permits");
  }

  return (
    <div>
      <h1>Add Permit</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Citizen ID"
          value={citizenId}
          onChange={(e) => setCitizenId(e.target.value)}
          required
        />

        <textarea
          placeholder="Business Name"
          value={businessName}
          onChange={(e) => setBusinessName(e.target.value)}
          required
        />

        <input
          placeholder="Permit Type"
          value={permitType}
          onChange={(e) => setPermitType(e.target.value)}
          required
        />

        <button type="submit">
          Save Product
        </button>
      </form>
    </div>
  );
}