function ModuleCard({ icon: Icon, name, value, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex min-h-24 w-full items-center gap-3 rounded-md bg-white p-5 text-left shadow-sm ring-1 transition hover:-translate-y-0.5 hover:shadow-md ${
        active ? 'ring-farm-green' : 'ring-black/5'
      }`}
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-farm-green text-white">
        <Icon size={20} />
      </span>
      <span>
        <span className="block text-lg font-semibold">{name}</span>
        <span className="block text-sm text-black/60">{value}</span>
      </span>
    </button>
  );
}

export default ModuleCard;
