import { SearchIcon } from "lucide-react";

export const SearchInput = () => {
  return (
    <form className="flex w-full max-w-[600px]">
      <div className="relative w-full">
        <input
          type="text"
          placeholder="search"
          className="w-full pl-4 py-2 pr-12 rounded-l-full border focus:outline-none focus:border-blue-500 "
        ></input>
        {/* remove search button*/}
      </div>
      <button
        type="submit"
        className="border-l-0 border rounded-r-full px-5 py-2.5 bg-gray-100 disabled:opacity-50 hover:bg-gray-200 disabled:cursor-not-allowed"
      >
        <SearchIcon className="size-5" />
      </button>
    </form>
  );
};
