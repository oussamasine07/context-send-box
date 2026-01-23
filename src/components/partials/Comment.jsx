const Comment = () => {
    return (
        <div className="bg-white border border-gray-200 rounded-lg p-5">
            <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-gray-800">John Doe</span>
                <span className="text-xs text-gray-500">2 hours ago</span>
            </div>
            <p className="text-gray-700 text-sm">
                This is a great article! Really enjoyed reading it.
            </p>
        </div>

    )
}

export default Comment;