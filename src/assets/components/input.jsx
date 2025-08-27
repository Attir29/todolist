function Input({ text, label, name, value, onChange, placeholder, type = "text" }) {
  return (
    <div className="flex flex-col w-full max-w-[600px] gap-5">
      <h3>{label}</h3>
      <input className="border rounded-lg p-2 focus:ring-2 focus:ring-gray-700 outline-none bg-white text-black placeholder:text-gray-500"
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
    </div>
  );
}

export default Input;