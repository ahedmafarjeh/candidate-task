"use client";

import { useEffect, useState } from "react";
import CandidateForm from "../components/CandidateForm";
import CandidateList from "../components/CandidateList";

export interface Candidate {
  id: string;
  name: string;
  email: string;
  role: string;
}

export default function CandidatesPage() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("candidates");
    if (stored) setCandidates(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem("candidates", JSON.stringify(candidates));
  }, [candidates]);

  const addCandidate = (candidate: Candidate) => {
    setCandidates([...candidates, candidate]);
  };

  const deleteCandidate = (id: string) => {
    setCandidates(candidates.filter((c) => c.id !== id));
  };

  return (
    <main className="max-w-3xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold text-center">
        Candidates
      </h1>

      <CandidateForm onAdd={addCandidate} />

      <CandidateList
        candidates={candidates}
        onDelete={deleteCandidate}
      />
    </main>
  );
}
