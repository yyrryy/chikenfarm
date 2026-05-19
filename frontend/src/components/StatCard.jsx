function StatCard({ label, value, detail }) {
  return (
    <article className="rounded-md bg-white p-4 shadow-sm ring-1 ring-black/5">
      <p className="text-sm text-black/60">{label}</p>
      <p className="mt-2 text-3xl font-bold">{value}</p>
      <p className="mt-1 text-sm text-black/50">{detail}</p>
    </article>
  );
}

export default StatCard;
