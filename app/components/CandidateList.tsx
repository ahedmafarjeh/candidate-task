import { Candidate } from "@/app/candidates/page";

interface Props {
  candidates: Candidate[];
  onDelete: (id: string) => void;
}

export default function CandidateList({
  candidates,
  onDelete,
}: Props) {
  if (candidates.length === 0) {
    return (
      <p className="text-center text-gray-500">
        No candidates yet.
      </p>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow divide-y">
      {candidates.map((c) => (
        <div
          key={c.id}
          className="flex items-center justify-between p-4"
        >
          <div>
            <p className="font-semibold">{c.name}</p>
            <p className="text-sm text-gray-500">
              {c.email} • {c.role}
            </p>
          </div>

          <button
            onClick={() => onDelete(c.id)}
            className="text-red-500 hover:text-red-700 transition"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
