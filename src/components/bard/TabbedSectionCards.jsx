import { Fragment } from "react";
import { Tab } from "@headlessui/react";
import classNames from "../../lib/classNames";
import RenderBardComponent from "../../lib/RenderBardComponent";

export default function TabbedSectionCards({ details }) {
    return (
        <div className="mx-auto my-14 px-6 lg:px-8">
            <div className="mx-auto max-w-6xl px-6 lg:px-8">
                {details.center_heading ? (
                    <div>
                        <div className="mx-auto max-w-4xl text-center">
                            <p
                                id="programs"
                                className={classNames("text-base font-semibold leading-7 text-primary-light")}
                            >
                                {details.tagline}
                            </p>
                            <h2 id={details.title
                            ? details.title.replace('&', "").replace(/\s+/g, "-").toLowerCase()
                            : ""} className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                                {details.title}
                            </h2>
                        </div>
                        <p className="mx-auto mt-6 max-w-3xl text-center text-lg leading-8 text-gray-600">
                            {details.description}
                        </p>
                    </div>
                ) : (
                    <div>
                        <div className="max-w-4xl">
                            <p
                                id="programs"
                                className={classNames("text-base font-semibold leading-7 text-primary-light")}
                            >
                                {details.tagline}
                            </p>
                            <h2 id={details.title
                            ? details.title.replace('&', "").replace(/\s+/g, "-").toLowerCase()
                            : ""} className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
                                {details.title}
                            </h2>
                        </div>
                        <p className="mt-4 max-w-3xl text-lg leading-8 text-gray-600">
                            {details.description}
                        </p>
                    </div>
                )}
                <Tab.Group as="div" className="mt-4">
                    <div className="-mx-4 flex overflow-hidden sm:mx-0">
                        <div className="flex-auto px-4 sm:px-0">
                            <Tab.List className=" flex space-x-10 border-b place-content-center">
                                {details.tabs.map((tab) => (
                                    <Tab
                                        key={tab.id}
                                        className={({ selected }) =>
                                            classNames(
                                                selected
                                                    ? "border-secondary-light text-secondary-light"
                                                    : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700",
                                                "whitespace-nowrap border-b-2 py-4 text-sm font-medium"
                                            )
                                        }
                                    >
                                        {tab.title}
                                    </Tab>
                                ))}
                            </Tab.List>
                        </div>
                    </div>
                    <Tab.Panels as={Fragment}>
                        {details.tabs.map((tab) => (
                            <Tab.Panel key={tab.id} className="">
                                {tab.cards.map((card) =>
                                    card.full_width_editor ? (
                                        <div key={card.id} className="pt-4 max-w-6xl mx-auto">
                                            <div className="mt-2">
                                                {card.title && <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 px-6 lg:px-8">
                                                    {card.title}
                                                </h3>}
                                                <div className="">
                                                    {card.bard.map((section) =>
                                                        RenderBardComponent(section)
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div key={card.id} className="space-y-6 pt-6 lg:pt-10">
                                            <div
                                                className="mx-auto grid max-w-2xl grid-cols-1 items-start gap-x-6 sm:gap-y-6 gap-y-4 lg:mx-0 lg:max-w-none lg:grid-cols-2 sm:px-16"
                                            >
                                                <div
                                                    className={classNames(
                                                        card.image_position
                                                            ? "sm:order-last"
                                                            : ""
                                                    )}
                                                >
                                                    <div className="items-center self-center justify-items-center relative overflow-hidden rounded-3xl bg-gray-900 px-6 pb-9 pt-64 shadow-2xl sm:px-12 lg:max-w-lg lg:px-8 lg:pb-8 xl:px-10 xl:pb-10">
                                                        <img
                                                            className="absolute inset-0 h-full w-full object-cover"
                                                            src={card.image && card.image.url}
                                                            alt={card.image && card.image.alt}
                                                        />
                                                    </div>
                                                </div>
                                                <div>
                                                    <div className="text-base leading-7 text-gray-700 lg:max-w-lg">
                                                        <h3 className={classNames("text-2xl font-bold tracking-tight text-gray-900 block bg-gradient-to-r bg-clip-text text-transparent pb-2 bg-primary")}>
                                                            {card.title}
                                                        </h3>
                                                        <div className="max-w-xl">
                                                            <p className="mt-1 line-clamp-6">
                                                                {card.body}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    {card.cta_title ? <div className="mt-8 flex">
                                                        <a
                                                            href={
                                                                card.cta_link
                                                            }
                                                            className={classNames("text-base font-semibold leading-7 text-primary-lighter")}
                                                        >
                                                            {card.cta_title}{" "}
                                                            <span aria-hidden="true">
                                                                &rarr;
                                                            </span>
                                                        </a>
                                                    </div> : <></>}
                                                </div>
                                            </div>
                                        </div>
                                    )
                                )}
                            </Tab.Panel>
                        ))}
                    </Tab.Panels>
                </Tab.Group>
            </div>
        </div>
    );
}
