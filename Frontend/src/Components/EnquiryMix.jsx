import { FiBarChart2 } from "react-icons/fi";

export default function EnquiryMix({ items }) {
  if (!items?.length) return null;
  const counts = new Map();
  for (const item of items) {
    const service =
      item.message?.match(/^Service: ([^\n]+)/)?.[1]?.trim() ||
      "General enquiries";
    counts.set(service, (counts.get(service) || 0) + 1);
  }
  const sorted = [...counts].sort((a, b) => b[1] - a[1]);
  const grouped = sorted.slice(0, 3);
  if (sorted.length > 3)
    grouped.push([
      "Other services",
      sorted.slice(3).reduce((n, pair) => n + pair[1], 0),
    ]);
  return (
    <section className="mix panel">
      <h2>
        <FiBarChart2 /> Enquiries by service
      </h2>
      <div>
        {grouped.map(([name, count], idx) => (
          <div key={idx}>
            <div className="between">
              <span>{name}</span>
              <strong>{count}</strong>
            </div>
            <div className="measure">
              <span style={{ width: (count / items.length) * 100 + "%" }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
