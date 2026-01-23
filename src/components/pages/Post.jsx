import Navbar from "../partials/Navbar";
import Comment from "../partials/Comment";

const Post = () => {

    return (
        <>
            <Navbar />

            <div className="max-w-7xl mx-auto pt-20 pb-5 px-4">
                <div className="p-5 border border-gray-300 rounded-xl bg-white w-full my-5">
                    {/* Post Title Section */}
                    <div className="relative w-full mb-10 rounded-xl overflow-hidden">
                        {/* Background */}
                        <div className="h-56 bg-gradient-to-r from-blue-600 to-indigo-600"></div>

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-black/40"></div>

                        {/* Back Home Button */}
                        <button className="absolute top-4 left-4 z-10 bg-white/90 hover:bg-white text-gray-800 text-sm font-medium px-4 py-2 rounded-md transition">
                        ← Back Home
                        </button>

                        {/* Title */}
                        <div className="absolute inset-0 flex items-center justify-center px-6">
                        <h1 className="text-white text-3xl md:text-4xl font-bold text-center">
                            Post Title Goes Here
                        </h1>
                        </div>
                    </div>

                    {/* Details Section */}
                    <div className="details bg-white border border-gray-200 rounded-lg p-6 mb-10">
                        <p className="text-gray-700 leading-relaxed mb-4">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                        </p>
                        <p className="text-gray-700 leading-relaxed mb-4">
                        Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                        </p>
                        <p className="text-gray-700 leading-relaxed">
                        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                        </p>
                    </div>

                    {/* Comments Section */}
                    <div className="comment space-y-8">
                        
                        {/* Comment Form */}
                        <div className="comment-form bg-white border border-gray-200 rounded-lg p-6">
                            <h3 className="text-lg font-semibold mb-4 text-gray-800">Leave a comment</h3>

                            <textarea
                                placeholder="Write your comment..."
                                className="w-full h-28 border border-gray-300 rounded-md p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
                            ></textarea>

                            <button className="bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium px-6 py-2 rounded-md transition">
                                Submit Comment
                            </button>
                        </div>

                        {/* Comments List */}
                        <div className="comments-list space-y-5">
                            <Comment />
                            <Comment />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )

}

export default Post;