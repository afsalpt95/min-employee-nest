"use client";

const Navbar = () => {
  return (
    <header className="h-15 bg-white-primaryi shadow flex items-center justify-between px-6">
      <h1 className="text-lg font-semibold text-text-primary">
        Dashboard
      </h1>

      <div className="flex items-center gap-4">
        <span className="text-sm text-text-secondary">
          Admin
        </span>

        <button className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-hover-primary transition">
          Logout
        </button>
      </div>
    </header>
  );
};

export default Navbar;
