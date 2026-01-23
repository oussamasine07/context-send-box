import Navbar from "../partials/Navbar";
import CardWrapper from "../partials/CardWrapper";


const Home = () => {

    return ( 
        <>
            <Navbar />
            <div className="max-w-7xl mx-auto pt-20">
                <div className="search-wrapper p-5 border border-gray-300 rounded-sm bg-white w-full">
                    <div className="relative w-full mx-auto">
                        <input
                            type="text"
                            placeholder="Search..."
                            className="w-full pl-4 pr-12 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                        <button
                            type="submit"
                            className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md"
                        >
                            Search
                        </button>
                    </div>
                </div>

                <div className="p-5 border border-gray-300 rounded-sm bg-white w-full my-5">
                    <CardWrapper />

                    <div className="pagination mt-4 flex justify-center items-center space-x-1">
                        {/* Previous Button */}
                        <button className="px-3 py-1 rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-100 transition-colors">
                            Previous
                        </button>

                        {/* Page Numbers */}
                        <button className="px-3 py-1 rounded-md border border-gray-300 bg-blue-500 text-white hover:bg-blue-600 transition-colors">
                            1
                        </button>
                        <button className="px-3 py-1 rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-100 transition-colors">
                            2
                        </button>
                        <button className="px-3 py-1 rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-100 transition-colors">
                            3
                        </button>
                        <span className="px-3 py-1 text-gray-500">...</span>
                        <button className="px-3 py-1 rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-100 transition-colors">
                            10
                        </button>

                        {/* Next Button */}
                        <button className="px-3 py-1 rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-100 transition-colors">
                            Next
                        </button>
                    </div>

                </div>
            </div>
        </>
        
        
    )

}

export default Home;