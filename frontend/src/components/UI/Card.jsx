function Card({ children, className = "" }) {
  return (
    <div
      className={`rounded-xl bg-zinc-800 p-5 shadow-sm ring-1 ring-zinc-700 ${className}`}
    >
      {children}
    </div>
  );
}

export default Card;
