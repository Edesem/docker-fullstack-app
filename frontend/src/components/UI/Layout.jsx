function Layout({ children }) {
  return (
    <div className="min-h-screen bg-zinc-900 px-4 py-10">
      <div className="mx-auto max-w-5xl">{children}</div>
    </div>
  );
}

export default Layout;
