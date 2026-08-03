import { BANNER_FALLBACK } from "../../lib/constants"
import classNames from "../../lib/classNames";
// import { Link } from "@inertiajs/react";
import HtmlToReact from "html-to-react";

const htmlToReact = new HtmlToReact.Parser();

export default function ThreeColumnWithBackground({ details }) {
    return (
        <div
            className={classNames(
                "relative isolate overflow-hidden py-20 sm:py-28 mt-12 bg-primary-darkest",
            )}
        >
            <img
                src={details.image ? details.image.url : BANNER_FALLBACK}
                alt={
                    details.image
                        ? details.image.alt
                        : "swirled fuschia background"
                }
                className="absolute inset-0 -z-10 h-full w-full object-cover opacity-10"
            />
            <div className="relative mx-auto max-w-6xl px-6 lg:px-8 ">
                <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-xl">
                    <p
                        className={classNames(
                            "tagline")}
                    >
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
                        className="text-4xl font-bold tracking-tight text-white sm:text-5xl"
                    >
                        {details.title}
                    </h2>
                    {details.body ? (
                        <div className="mt-4 text-gray-200">{details.body}</div>
                    ) : (
                        <></>
                    )}
                </div>
                <div className="mx-auto max-w-2xl lg:max-w-none">
                    <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-2 lg:grid-cols-3">
                        {details.cards.map((card) => (
                            <div key={card.id} className="sm:flex lg:block">
                                <div className="sm:ml-6 sm:mt-0 lg:ml-0">
                                    <h3
                                        className={classNames(
                                            "text-3xl font-semibold text-secondary-lighter")}
                                    >
                                        {card.title}
                                    </h3>
                                    <div className="mt-2 text-sm text-gray-100">
                                        {htmlToReact.parse(card.body)}
                                    </div>
                                    <div className="flex mt-8 flex-wrap justify-start">
                                        {card.cta_group.map((cta) => (
                                            <a
                                                key={cta.id}
                                                href={cta.link}
                                                className="text-white pr-8 text-lg"
                                            >
                                                {cta.title}{" "}
                                                {/* {card.cta1_append_arrow ? (
                                                    <span aria-hidden="true">
                                                        &rarr;
                                                    </span>
                                                ) : (
                                                    <></>
                                                )} */}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
