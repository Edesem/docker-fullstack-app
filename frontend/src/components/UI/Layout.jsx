function Layout({ children }) {
  return (
    <div className="bg-zinc-900 px-4 py-10 min-h-screen">
      <div className="mx-auto max-w-5xl">{children}</div>
    </div>
  );
}

export default Layout;
