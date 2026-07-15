import classNames from "../../lib/classNames";

export default function ScrollingCards({ details }) {
    return (
        <div className="bg-white">
            <div className="pt-14 pb-12 xl:mx-auto xl:max-w-6xl px-6">
                <div className="px-4 sm:flex sm:items-center sm:justify-between sm:px-6 lg:px-8 xl:px-0">
                    <div>
                        <p className="text-lg font-semibold leading-8 tracking-tight text-gray-900  block bg-gradient-to-r from-primary-lighter to-secondary-lighter bg-clip-text text-transparent">
                            {details.tagline}
                        </p>
                        <h2
                            id={
                                details.title
                                    ? details.title
                                          .replace(/\s+/g, "-")
                                          .toLowerCase()
                                    : ""
                            }
                            className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
                        >
                            {details.title}
                        </h2>
                    </div>
                    <a
                        href="#"
                        className="hidden text-sm font-semibold text-gray-900 bg-gradient-to-r from-fuchsia-700 to-sky-600 bg-clip-text text-transparent pb-2 hover:text-indigo-500 sm:block"
                    >
                        {details.continuation}
                        {details.continuation ? (
                            <span aria-hidden="true"> &rarr;</span>
                        ) : (
                            <span></span>
                        )}
                    </a>
                </div>
                <div className="mt-4 flow-root">
                    <div className="-my-2">
                        <div className="relative box-content h-80 overflow-x-auto py-5 xl:overflow-y-hidden">
                            {details.cards && details.cards.length > 0 ? (
                                <div
                                    className="absolute flex space-x-8 "
                                >
                                    {details.cards.map((card) => (
                                        <a
                                            key={card.title}
                                            href={card.link}
                                            className="relative flex h-80 w-56 flex-col overflow-hidden rounded-lg p-6 hover:saturate-150"
                                        >
                                            <span
                                                aria-hidden="true"
                                                className="absolute inset-0"
                                            >
                                                <img
                                                    src={card.image && card.image.url}
                                                    alt={card.title}
                                                    className="h-full w-full object-cover object-center"
                                                />
                                            </span>
                                            <span
                                                aria-hidden="true"
                                                className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-gray-800 opacity-50"
                                            />
                                            <span className="relative mt-auto text-center text-xl font-bold text-white">
                                                {card.title}
                                            </span>
                                        </a>
                                    ))}
                                </div>
                            ) : (
                                <div>Coming Soon!</div>
                            )}
                        </div>
                    </div>
                </div>
                {details.continuation ? (
                    <div className="mt-6 px-4 sm:hidden">
                        <p
                            className="block text-sm font-semibold  text-gray-900 bg-gradient-to-r from-fuchsia-700 to-sky-600 bg-clip-text text-transparent pb-"
                        >
                            Scroll for More Options
                            <span aria-hidden="true"> &rarr;</span>
                        </p>
                    </div>
                ) : (
                    <></>
                )}
            </div>
        </div>
    );
}
