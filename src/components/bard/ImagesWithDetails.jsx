import HtmlToReact from 'html-to-react';

const htmlToReact = new HtmlToReact.Parser();

export default function ImagesWithDetails({details}) {
    return (
        <div className="mx-auto max-w-6xl py-12 px-6 lg:px-8">
            <div className="mx-auto max-w-2xl lg:text-center">
                <p className="text-lg font-semibold leading-8 tracking-tight text-gray-900  block bg-gradient-to-r from-primary-lighter to-secondary-lighter bg-clip-text text-transparent">
                    {details.tagline}
                </p>
                <h2 id={details.title
                            ? details.title.replace('&', "").replace(/\s+/g, "-").toLowerCase()
                            : ""} className="mt-1 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                    {details.title}
                </h2>
            </div>
            <ul
                role="list"
                className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4 xl:gap-x-8"
            >
                {details.cards.map((card) => (
                    <li key={card.id} className="relative">
                        <div className="group aspect-square block w-full overflow-hidden rounded-lg bg-gray-100 focus-within:ring-2 focus-within:ring-indigo-500 focus-within:ring-offset-2 focus-within:ring-offset-gray-100">
                            <img
                                src={card.image && card.image.url}
                                alt={card.title}
                                className="pointer-events-none object-cover h-full w-full group-hover:saturate-150"
                            />
                            <a
                                href={card.link}
                                className="absolute inset-0 focus:outline-none"
                            >
                                <span className="sr-only">
                                    View details for {card.title}
                                </span>
                            </a>
                        </div>
                        <p className="pointer-events-none mt-2 block font-medium text-gray-900">
                            {card.title}
                        </p>
                        {card.body ? (
                            <p className="mt-2 pointer-events-none block text-sm font-medium text-gray-500">
                                {htmlToReact.parse(card.body)}
                            </p>
                        ) : (
                            <></>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}
