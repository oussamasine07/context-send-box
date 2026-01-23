const Navbar = () => {
    return (
        <nav className="bg-white shadow-md fixed w-full z-10 top-0">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center space-x-2">
                        <span className="text-indigo-600 font-bold text-2xl">PostForge</span>
                        <span className="text-gray-400 italic text-sm">Blog your thoughts</span>
                    </div>

                    
                    <div className="hidden md:flex space-x-6">
                        <a className="text-gray-700 hover:text-indigo-600 font-medium transition">Home</a>
                        <a className="text-gray-700 hover:text-indigo-600 font-medium transition">Posts</a>
                        <a className="text-gray-700 hover:text-indigo-600 font-medium transition">About</a>
                    </div>

                    
                    <div className="flex items-center space-x-4">

                        
                        <button className="bg-indigo-600 text-white px-4 py-2 rounded-full hover:bg-indigo-700 transition font-semibold text-sm">
                        Create Post
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;