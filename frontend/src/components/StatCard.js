export default function StatCard({ label, value }) {
  return (
    <div className="rounded-xl border border-sand bg-paper p-5">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-1 font-serif text-3xl font-semibold">{value}</p>
    </div>
  );
}