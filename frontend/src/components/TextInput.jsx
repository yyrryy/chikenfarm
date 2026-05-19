function TextInput({ label, ...props }) {
  return (
    <label className="flex flex-col gap-1 text-sm font-medium text-black/70">
      {label}
      <input
        className="h-10 rounded-md border border-black/10 bg-white px-3 text-base text-farm-ink outline-none transition focus:border-farm-green focus:ring-2 focus:ring-farm-green/20"
        {...props}
      />
    </label>
  );
}

export default TextInput;
