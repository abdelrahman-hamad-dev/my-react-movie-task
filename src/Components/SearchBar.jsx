import { FaSearch } from "react-icons/fa";

export default function SearchBar({setTitle,Title}) {
  const handleSearch = (e) => {
    setTitle(e.target.value);
  }
  return (
    <div className="relative w-[180px] sm:w-[220px] md:w-[260px] lg:w-[300px] my-2 mx-auto">
      <input
        type="text"
        onChange={handleSearch}
        className="Search border mx-auto block w-full rounded-lg border-gray-800 outline-0 bg-gray-200 text-base p-2 focus:border-amber-400 focus:ring-1 focus:ring-amber-300"
        placeholder="Search for a movie..."
        value={Title}
      />
      <FaSearch
        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
        size={16}
      />
    </div>
  );
}
