import HtmlToReact from 'html-to-react';

const htmlToReact = new HtmlToReact.Parser();

export default function ThreeColumnWithHeader({ details }) {
    return (
        <div className="bg-white">
            <div className="mx-auto max-w-6xl pt-14 pb-10 px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:max-w-none">
                    <div className="max-w-3xl">
                        {details.tagline ? (
                            <p className="text-lg font-semibold leading-8 tracking-tighttext-gray-900 block bg-gradient-to-r from-secondary to-tertiary-dark bg-clip-text text-transparent">
                                {details.tagline}
                            </p>
                        ) : (
                            <></>
                        )}
                        <h2 id={details.title
                            ? details.title.replace('&', "").replace(/\s+/g, "-").toLowerCase()
                            : ""} className="text-4xl font-bold tracking-tight text-gray-900">
                            {details.title}
                        </h2>
                        {details.body ? (
                            <p className="mt-4 text-gray-500">{htmlToReact.parse(details.body)}</p>
                        ) : (
                            <></>
                        )}
                    </div>
                    <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-6 lg:grid-cols-3">
                        {details.text_cards.map((text_card) => (
                            <div
                                key={text_card.title}
                                className="sm:flex lg:block"
                            >
                                <div className="sm:ml-6 sm:mt-0 lg:ml-0">
                                    <h3 className="text-3xl font-semibold text-primary">
                                        {text_card.title}
                                    </h3>
                                    <p className="mt-2 text-sm text-gray-600">
                                        {htmlToReact.parse(text_card.body)}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
