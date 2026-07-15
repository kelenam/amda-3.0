import { BANNER_FALLBACK } from "../../lib/constants"

export default function LinkablestatsWithBackground({ details }) {
    return (
        <div className="relative isolate mt-12 overflow-hidden bg-gray-900 py-20 sm:py-28">
            <img
                src={
                    details.background_image
                        ? details.background_image.url
                        : BANNER_FALLBACK
                }
                alt={
                    details.background_image
                        ? details.background_image.alt
                        : 'swirled fuschia background'
                }
                className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40"
            />
            <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-xl">
                    <h2
                        id={
                            details.title
                                ? details.title
                                      .replace(/\s+/g, '-')
                                      .toLowerCase()
                                : ''
                        }
                        className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
                    >
                        {details.title}
                    </h2>
                    {/* <p className="mt-6 text-lg leading-8 text-gray-300">
            </p> */}
                </div>
                <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-8 text-white sm:mt-20 sm:grid-cols-2 sm:gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-3">
                    {details.stats.map((stat) => (
                        <a href={stat.link ? stat.link : ""}>
                            <div
                                className="flex flex-col gap-y-3 border-l border-white/10 pl-6"
                                key={stat.id}
                            >
                                <p className="order-first text-7xl font-semibold tracking-tight">
                                    {stat.stat}
                                </p>
                                <p className="leading-6">
                                    {stat.description}
                                </p>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
}
