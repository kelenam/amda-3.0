
export default function HalfTextQuadrantHalfImage({details}) {
    {console.log(details)}
    return (
        <div className="relative bg-primary-dark">
            <div className="h-80 absolute inset-x-0 bottom-0 xl:top-0 xl:h-full">
                <div className="h-full w-full xl:grid xl:grid-cols-2">
                    <div className="h-full xl:relative xl:col-start-2">
                        <img
                            className="h-full w-full object-cover  xl:absolute xl:inset-0 backdrop-filter "
                            src={details.image && details.image.url}
                            alt={details.image && details.image.alt}
                        />
                        <div
                            aria-hidden="true"
                            className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-primary-dark xl:inset-y-0 xl:left-0 xl:h-full xl:w-32 xl:bg-gradient-to-r"
                        ></div>
                    </div>
                </div>
            </div>
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:max-w-7xl lg:px-8 xl:grid xl:grid-cols-2 xl:grid-flow-col-dense xl:gap-x-8">
                <div className="relative pt-12 pb-64 sm:pt-24 sm:pb-64 xl:col-start-1 xl:pb-24">
                    <p className="px-2 text-sm font-semibold tracking-wide uppercase">
                        <span
                            className="bg-gradient-to-r from-primary-lightest to-secondary-lighter bg-clip-text text-transparent"
                        >
                            {details.tagline}
                        </span>
                    </p>
                    <h2 id={details.title ? details.title.replace(/\s+/g, '-').toLowerCase() : ""} className="mt-3 px-2 text-3xl sm:text-4xl font-extrabold text-white">
                        {details.title}
                    </h2>
                    <p className="mt-5 px-2 text-lg text-white">
                        {details.description}{" "}
                    </p>
                    <div className="mt-7 grid grid-cols-1 gap-y-8 gap-x-5 sm:grid-cols-2">
                        {details.boxes.map(box => <a
                            href={box.link}
                            key={box.id}
                            className="group p-2 hover:border-white border-2 border-transparent rounded-lg hover:shadow-lg"
                        >
                            <span className="block text-xl font-bold text-white">
                                {box.title}
                            </span>

                            <span className="mt-1 block text-base text-white">
                                {box.description}
                            </span>
                        </a>)}
                    </div>
                </div>
            </div>
        </div>
    );
}
