const InputField = ({ label, type, name, value, onChange }) => (
  <div className="mb-4">
    <label className="block text-xs uppercase tracking-wide text-white/60 mb-2">
      {label}
    </label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      className="w-full p-3 bg-midnight-muted border border-white/10 text-white rounded-2xl focus:outline-none focus:border-primary transition"
    />
  </div>
);

export default InputField;
