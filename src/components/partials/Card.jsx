const Card = () => {

    return (
        <div className="bg-white border border-gray-200 rounded-lg p-5 hover:border-blue-400 transition-colors duration-300 flex flex-col justify-between">
            <div>
                <h3 className="font-semibold text-lg mb-2 text-gray-800">
                Sunt aut facere repellat provident occaecati
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                Quia et suscipit, suscipit recusandae consequuntur expedita et cum...
                </p>
            </div>
            <button className="mt-auto bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium py-2 px-4 rounded-md transition-colors duration-300">
                View More
            </button>
        </div>
    )
}

export default Card;