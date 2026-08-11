function Heading({ children, level = 1, className }) {
  const Tag = `h${level}`;
  const sizes = {
    1: "text-4xl",
    2: "text-3xl",
    3: "text-2xl",
    4: "text-lg",
  };

  return (
    <Tag
      className={`text-center font-bold text-zinc-100 ${sizes[level]} tracking-tight ${className}`}
    >
      {children}
    </Tag>
  );
}

export default Heading;
