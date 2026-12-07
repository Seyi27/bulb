export function Field({
  label,
  name,
  type = "text",
  required = false,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <label
      htmlFor={name}
      className="block cursor-text rounded-2xl border border-black/10 bg-white px-3 py-3 transition focus-within:border-deep-green focus-within:ring-2 focus-within:ring-deep-green/15"
    >
      <span className="block text-sm text-gray-1 sm:text-base">{label}</span>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="mt-1 block w-full bg-transparent text-lg text-deep-green focus:outline-none"
      />
    </label>
  );
}