import { Link } from "@inertiajs/react";

export default function ThreeColumnsWithImages({ details }) {
    return (
        <div key={details.id} className="bg-slate-50 py-10 sm:py-16 mt-8">
            <div className="mx-auto max-w-6xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    {details.tagline ? (
                        <p className="tagline">
                            {details.tagline}
                        </p>
                    ) : (
                        <></>
                    )}
                    <h2 id={details.title
                            ? details.title.replace('&', "").replace(/\s+/g, "-").toLowerCase()
                            : ""} className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        {details.title}
                    </h2>
                    {details.body ? (
                        <p className="mt-2 text-lg leading-8 text-gray-600">
                            {details.body}
                        </p>
                    ) : (
                        <></>
                    )}
                </div>
                <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-12 lg:mx-0 lg:max-w-none lg:grid-cols-3">
                    {details.cards.map((card) => (
                        <a key={card.id} href={card.link} className="hover:scale-105 ease-in-out transition duration-150">
                            <article
                                key={card.id}
                                className="flex flex-col items-start justify-between"
                            >
                                <div className="relative w-full">
                                    <img
                                        src={card.image && card.image.url}
                                        alt=""
                                        className="aspect-[16/9] w-full rounded-2xl bg-gray-100 object-cover sm:aspect-[2/1] lg:aspect-[3/2]"
                                    />
                                    <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-gray-900/10" />
                                </div>
                                <div className="max-w-xl">
                                    <div className="group relative">
                                        <h3 className="mt-5 text-lg font-semibold leading-6 text-primary group-hover:text-primary-light">
                                            <span className="absolute inset-0" />
                                            {card.title}
                                        </h3>
                                        <p className="mt-1 line-clamp-5 text-sm leading-6 text-gray-600">
                                            {card.body}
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
