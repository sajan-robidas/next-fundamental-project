import Link from "next/link";

function HomePage() {
  return (
    <div>
      <h1 className="text-7xl text-red-400">HomePage</h1>
      <Link href="/about" className="text-xl text-blue-400 inline-block mt-8">
        AboutPage
      </Link>
    </div>
  );
}

export default HomePage;
