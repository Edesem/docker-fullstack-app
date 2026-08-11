function Input({ type, name, value, onChange, placeholder, required = true }) {
  return (
    <input
      className="bg-zinc-300 my-1 p-2 border rounded w-full"
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
    />
  );
}

export default Input;
