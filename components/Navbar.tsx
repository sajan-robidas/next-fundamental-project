import Link from "next/link";

function Navbar() {
  return (
    <nav className="flex gap-x-4 py-4 max-w-3xl mx-auto  ">
      <Link href="/">Home</Link>
      <Link href="/counter">Counter</Link>
      <Link href="/tours">Tours</Link>
      <Link href="/actions">Actions</Link>
    </nav>
  );
}

export default Navbar;
