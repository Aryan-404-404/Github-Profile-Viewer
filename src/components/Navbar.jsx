export default function Navbar() {
  return (
    <nav className="w-full bg-black sticky top-0 text-white px-10 py-4 flex justify-between items-center shadow-md">
      <h1 className="text-xl font-semibold tracking-wide">
        <span className="text-gray-400">&lt;</span>
        <span className="text-white">GitInfo</span>
        <span className="text-gray-400">/&gt;</span>
      </h1>

      <a href="/" className="text-sm hover:text-gray-300 transition" >
        Home
      </a>

    </nav>
  );
}
