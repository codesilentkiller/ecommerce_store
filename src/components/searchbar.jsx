

const searchBar = () => {
    return (
        <div className="flex items-center justify-center">
            <input
                type="text"
                placeholder="Search for products..."
                className="w-1/2 rounded-l-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <button className="rounded-r-md bg-emerald-600 px-4 py-2 text-white hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500">
                Search
            </button>
        </div>
    )
}

export default searchBar;