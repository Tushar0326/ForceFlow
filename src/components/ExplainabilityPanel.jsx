export default function ExplainabilityPanel({ reasons }) {
  if (!reasons || reasons.length === 0) return null;

  return (
    <div className="card bg-gray-50 border-l-4 border-black">
      <h3 className="font-semibold mb-2">🤖 Why this UI?</h3>
      <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
        {reasons.map((reason, index) => (
          <li key={index}>{reason}</li>
        ))}
      </ul>
    </div>
  );
}
