"use client";

import { useState } from "react";
import { Candidate } from "@/app/candidates/page";

interface Props {
  onAdd: (candidate: Candidate) => void;
}

export default function CandidateForm({ onAdd }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !role) {
      alert("All fields are required");
      return;
    }

    onAdd({
      id: Date.now().toString(),
      name,
      email,
      role,
    });

    setName("");
    setEmail("");
    setRole("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-base-100 p-8 rounded-2xl shadow-xl space-y-6 max-w-md mx-auto"
    >
      <h2 className="text-2xl font-bold text-center text-primary">
        Add New Candidate
      </h2>

      <div className="form-control w-full">
        <label className="label">
          <span className="label-text">Name</span>
        </label>
        <input
          type="text"
          placeholder="Enter candidate name"
          className="input input-bordered w-full"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="form-control w-full">
        <label className="label">
          <span className="label-text">Email</span>
        </label>
        <input
          type="email"
          placeholder="Enter email"
          className="input input-bordered w-full"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="form-control w-full">
        <label className="label">
          <span className="label-text">Role</span>
        </label>
        <input
          type="text"
          placeholder="Enter role"
          className="input input-bordered w-full"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />
      </div>

      <button className="btn btn-primary w-full mt-4">
        Add Candidate
      </button>
    </form>
  );
}
