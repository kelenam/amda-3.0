import HtmlToReact from 'html-to-react';

const htmlToReact = new HtmlToReact.Parser();

export default function FourColumnsImageAndTextCards({ details }) {

    const toggleClamp = (e) => {
    };

    return (
        <div className="bg-white pb-8">
            <div className="mt-12 max-w-6xl px-6 lg:px-8 mx-auto">
                <div className="mx-auto max-w-4xl text-center">
                    <p className="tagline">
                        {details.tagline}
                    </p>
                    <h2
                        id={details.title
                            ? details.title.replace('&', "").replace(/\s+/g, "-").toLowerCase()
                            : ""}
                        className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
                    >
                        {details.title}
                    </h2>
                    <div className="mt-4 text-lg leading-8 text-gray-600">
                        {htmlToReact.parse(details.description)}
                    </div>
                </div>
             
                <div className="mx-auto mt-12 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-6 lg:mx-0 lg:max-w-none md:grid-cols-2 lg:grid-cols-4">
                    {details.cards.map((card) => (
                        <a href={card.link} key={card.id}>
                            <article
                                className="flex flex-col items-start"
                            >
                                <div className="relative w-full">
                                    <img
                                        src={card.image && card.image.url}
                                        alt={card.image && card.image.alt}
                                        className="w-full rounded-md bg-gray-100 object-cover h-60 max-h-72"
                                    />
                                    <div className="absolute inset-0 rounded-md ring-1 ring-inset ring-gray-900/10" />
                                </div>
                                <div className="max-w-xl">
                                    <div className="group relative">
                                        <h3 className="mt-4 text-xl font-semibold leading-6 text-primary-light">
                                            <span className="absolute inset-0" />
                                            {card.title}
                                        </h3>
                                        <p className="mt-2 text-sm leading-5 text-gray-600 hover:text-primary">
                                            {card.description}
                                        </p>
                                    </div>
                                </div>
                            </article>
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
}
