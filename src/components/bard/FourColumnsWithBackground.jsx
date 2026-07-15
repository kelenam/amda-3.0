import { BANNER_FALLBACK } from "@/Constants";
import classNames from "../../lib/classNames"
// import { Link } from "@inertiajs/react";

export default function ThreeColumnWithBackground({ details }) {
    return (
        <div className="relative isolate overflow-hidden bg-primary-darker py-20 sm:py-28 mt-12">
            <img
                src={details.image ? details.image.url : BANNER_FALLBACK}
                alt={details.image ? details.image.alt : "swirled fuschia background"}
                className="absolute inset-0 -z-10 h-full w-full object-cover opacity-10"
            />
            <div className="relative mx-auto max-w-6xl px-6 lg:px-8 ">
                <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-xl">
                    <p className="text-base font-semibold leading-7 bg-gradient-to-r to-secondary-lighter from-primary-light bg-clip-text text-transparent">
                        {details.tagline}
                    </p>
                    <h2 id={details.title ? details.title.replace(/\s+/g, '-').toLowerCase() : ""} className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                        {details.title}
                    </h2>
                    {details.body ? (
                        <p className="mt-4 text-gray-200">{details.body}</p>
                    ) : (
                        <></>
                    )}
                </div>
                <div className="mx-auto max-w-2xl lg:max-w-none">
                    <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-8 lg:grid-cols-3">
                        {details.text_cards.map((text_card) => (
                            <div
                                key={text_card.title}
                                className="sm:flex lg:block"
                            >
                                <div className="sm:ml-6 sm:mt-0 lg:ml-0">
                                    <h3 className="text-3xl font-semibold text-secondary-lighter">
                                        {text_card.title}
                                    </h3>
                                    <p className="mt-2 text-sm text-gray-50">
                                        {text_card.body}
                                    </p>
                                    <div className="flex mt-8 flex-wrap justify-start">
                                        <a
                                            target={text_card.cta1_new_window ? "_blank" : ""}
                                            href={text_card.cta1_link.url}
                                            className={classNames(
                                                `${text_card.cta1_display_options.key}`
                                            )}
                                        >
                                            {text_card.cta1_title}{" "}
                                            {text_card.cta1_append_arrow ? <span aria-hidden="true">
                                                &rarr;
                                            </span>: <></>}
                                        </a>
                                        <a
                                            target={text_card.cta2_new_window ? "_blank" : ""}
                                            href={text_card.cta2_link.url}
                                            className={classNames(
                                                `${text_card.cta2_display_options.key}`
                                            )}
                                        >
                                            {text_card.cta2_title}{" "}
                                            {text_card.cta2_append_arrow ? <span aria-hidden="true">
                                                &rarr;
                                            </span>: <></>}
                                        </a>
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
