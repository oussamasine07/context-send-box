import Card from "./Card";

const CardWrapper = () => {

    return (
        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-4">
            {/* <div
                key={article.id}
                className="bg-white border border-gray-200 rounded-lg p-5 hover:border-blue-400 transition-colors duration-300"
            >
                <h3 className="font-semibold text-lg mb-2 text-gray-800">atical title</h3>
                <p className="text-gray-600 text-sm">
                    {article.body.length > 80
                        ? article.body.substring(0, 80) + "..."
                        : article.body}

                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                </p>
            </div> */}

            <Card />
            <Card />
            <Card />
            <Card />
            <Card />
            <Card />
            <Card />
        </div>
    )
}

export default CardWrapper;