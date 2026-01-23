import Navbar from "../partials/Navbar";

const CreatePost = () => {

    return (
        <>
            <Navbar />
            <div className="max-w-7xl mx-auto pt-20 pb-5 px-4">
                <div className="relative p-6 border border-gray-200 rounded-xl bg-white w-full my-5">
                    
                    {/* Go Back Button */}
                    <button className="absolute top-4 left-4 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium px-4 py-2 rounded-md transition">
                    ← Go Back
                    </button>

                    {/* Header */}
                    <div className="mb-6 pt-10">
                        <h2 className="text-2xl font-semibold text-gray-800">Create New Post</h2>
                        <p className="text-sm text-gray-500 mt-1">
                            Share your thoughts with the community
                        </p>
                    </div>

                    {/* Form */}
                    <form className="space-y-6">
                    
                        {/* Title */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                            Post Title
                            </label>
                            <input
                            type="text"
                            placeholder="Enter a catchy title..."
                            className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        {/* Description */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                            Short Description
                            </label>
                            <input
                            type="text"
                            placeholder="Brief summary of your post..."
                            className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        {/* Content */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                            Content
                            </label>
                            <textarea
                            placeholder="Write your post content here..."
                            className="w-full min-h-[180px] border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                            ></textarea>
                        </div>

                        {/* Submit */}
                        <div className="flex justify-end pt-4 border-t border-gray-100">
                            <button
                            type="submit"
                            className="px-6 py-2 text-sm font-medium rounded-md bg-blue-500 text-white hover:bg-blue-600 transition"
                            >
                            Publish Post
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </>
    )

}

export default CreatePost;