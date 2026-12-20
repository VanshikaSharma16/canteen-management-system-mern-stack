const InputField = ({ label, type = "text", name, value, onChange, error, autoComplete }) => (
  <div className="mb-4">
    <label htmlFor={name} className="block text-xs uppercase tracking-wide text-white/60 mb-2">
      {label}
    </label>
    <input
      id={name}
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      autoComplete={autoComplete}
      aria-invalid={Boolean(error)}
      aria-describedby={error ? `${name}-error` : undefined}
      className={`w-full p-3 bg-midnight-muted border text-white rounded-2xl focus:outline-none focus:border-primary transition ${
        error ? "border-red-400/70" : "border-white/10"
      }`}
    />
    {error && (
      <p id={`${name}-error`} className="text-xs text-red-300 mt-1">
        {error}
      </p>
    )}
  </div>
);

export default InputField;
