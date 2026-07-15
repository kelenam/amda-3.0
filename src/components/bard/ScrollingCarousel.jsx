import Carousel from 'nuka-carousel';

export default function ScrollingCarousel({ details }) {
    return (
        <div className="bg-gradient-to-b from-primary-900 via-primary to-white">
            <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
                <div className="xl:mx-auto xl:max-w-7xl xl:px-8">
                    <div className="px-4 sm:flex sm:items-center sm:justify-between sm:px-6 lg:px-8 xl:px-0">
                        <div className="mx-auto max-w-4xl text-center">
                            <p className="p-1 text-sm font-semibold uppercase tracking-wide">
                                <span className="bg-gradient-to-r from-secondary-lighter to-primary-lightest bg-clip-text text-transparent">
                                    {/* {details.tagline} */}
                                </span>
                            </p>
                            <h2
                                id={
                                    details.title
                                        ? details.title
                                              .replace('&', '')
                                              .replace(/\s+/g, '-')
                                              .toLowerCase()
                                        : ''
                                }
                                className="text-2xl font-extrabold text-white md:text-3xl lg:text-4xl"
                            >
                                {details.title}
                            </h2>
                            <p className="text-md mt-2 text-indigo-50 sm:mt-4 md:text-lg">
                                {details.description}
                            </p>
                        </div>
                    </div>
                    <a
                        href={details.more_content_link}
                        className="hidden pb-2 text-end text-sm font-medium text-primary-lightest hover:text-secondary-lighter sm:block"
                    >
                        {details.more_content_title}{' '}
                        {details.more_content_title && (
                            <span aria-hidden="true"> &rarr;</span>
                        )}
                        {/* {details.continuation}
                        {details.continuation ? (<span aria-hidden="true"> &rarr;</span>) : <span></span>} */}
                    </a>
                    <div className="flow-root">
                        <div className="">
                            <div className="relative overflow-x-auto py-2">
                                <Carousel
                                    id="non-mobile-carousel"
                                    key="non-mobile-carousel"
                                    autoplay={true}
                                    autoplayInterval={3600}
                                    transitionMode={'scroll'}
                                    wrapAround={true}
                                    withoutControls={true}
                                    cellSpacing={8}
                                    animation={'zoom'}
                                    cellAlign={'center'}
                                    pauseOnHover={true}
                                    slidesToShow={3}
                                    speed={1200}
                                    className="hidden sm:block"
                                >
                                    {details.carousel_items.map((card) => (
                                        <a
                                            key={card.key}
                                            href={card.link}
                                            className="relative flex h-52 w-80 flex-col overflow-hidden xl:rounded-xl p-6 hover:saturate-150 xl:w-auto md:rounded-none"
                                        >
                                            <span
                                                aria-hidden="true"
                                                className="absolute inset-0"
                                            >
                                                <img
                                                    src={
                                                        card.image &&
                                                        card.image.url
                                                    }
                                                    alt={
                                                        card.image &&
                                                        card.image.alt
                                                    }
                                                    className="h-full w-full object-cover object-center"
                                                />
                                            </span>
                                            {/* 
                                    <span
                                        aria-hidden="true"
                                        className="absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-gray-900"
                                    />
                                    <span className="relative mt-auto pb-2 text-center text-2xl text-white">
                                        {card.name} 
                                    </span> */}
                                        </a>
                                    ))}
                                </Carousel>
                                <Carousel
                                    id="mobile-carousel"
                                    key="mobile-carousel"
                                    autoplay={true}
                                    autoplayInterval={2400}
                                    transitionMode={'scroll'}
                                    wrapAround={true}
                                    withoutControls={true}
                                    animation={'zoom'}
                                    cellSpacing={1}
                                    cellAlign={'center'}
                                    pauseOnHover={true}
                                    slidesToShow={1.5}
                                    speed={850}
                                    className="block sm:hidden"
                                >
                                    {details.carousel_items.map((card) => (
                                        <a
                                            key={card.id}
                                            href={card.link}
                                            className="relative flex h-48 w-80 flex-col overflow-hidden rounded-lg border border-primary-lightest object-fill p-6 hover:saturate-150 xl:w-auto"
                                        >
                                            <span
                                                aria-hidden="true"
                                                className="absolute inset-0"
                                            >
                                                <img
                                                    src={
                                                        card.image &&
                                                        card.image.url
                                                    }
                                                    alt={
                                                        card.image &&
                                                        card.image.alt
                                                    }
                                                    className="h-full w-full object-cover object-center"
                                                />
                                            </span>
                                            <span
                                                aria-hidden="true"
                                                className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-gray-800 opacity-50"
                                            />
                                            {/* <span className="relative mt-auto text-center text-xl font-bold text-white">
                                        {card.title}
                                    </span> */}
                                        </a>
                                    ))}
                                </Carousel>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 px-4 sm:hidden">
                        {details.more_content_link && (
                            <a
                                href={details.more_content_link}
                                className="block pb-2 text-center text-sm font-semibold text-primary-dark hover:text-secondary-dark hover:opacity-90"
                            >
                                Browse all Events
                                <span aria-hidden="true"> &rarr;</span>
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
