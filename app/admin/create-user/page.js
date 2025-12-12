"use client";
import { useState } from "react";

export default function CreateUserPage() {
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("developer");

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await fetch("/admin/create-user/route", {
            method: "POST",
            body: JSON.stringify({ email, role }),
            headers: { "Content-Type": "application/json" },
        });
        const data = await res.json();
        alert(data.success ? "User created!" : data.error);
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-6 p-6 border rounded">
            <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} className="input mb-2"/>
            <select value={role} onChange={e=>setRole(e.target.value)} className="input mb-2">
                <option value="developer">Developer</option>
                <option value="tester">Tester</option>
            </select>
            <button type="submit" className="btn mt-2">Create</button>
        </form>
    );
}
