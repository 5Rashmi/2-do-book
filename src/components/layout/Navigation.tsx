import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed py-4 w-full backdrop-blur-md bg-white/70 shadow-md z-50">
      <div className="mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-bold text-primary tracking-tight"
        >
          2do<span className="text-accent">Book</span>
        </Link>

        {/* Navigation Links */}
        <nav className="flex items-center gap-3">
          {[
            { name: "Home", href: "/" },
            { name: "Dashboard", href: "/dashboard" },
            { name: "Profile", href: "/profile" },
          ].map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="px-4 py-2 rounded-full text-sm font-medium text-text hover:bg-primary hover:text-white transition-all duration-200"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Placeholder for Avatar or Login */}
        <div>
          <button className="text-sm font-medium text-white bg-primary px-4 py-2 rounded-full hover:bg-indigo-600 transition">
            Login
          </button>
        </div>
      </div>
    </header>
  );
}
