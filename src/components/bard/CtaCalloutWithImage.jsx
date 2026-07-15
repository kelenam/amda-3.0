let info = {
    title_first_half: 'Ready to take center stage?',
    title_second_half: 'Start your free application today.',
    body: 'It takes less than two minutes to get started and to step in the direction of your dreams. Start your application today and see where AMDA can take you!',
    cta_title: 'Apply for Free',
    cta_link: {
        url: '/apply',
    },
    image: {
        url: 'https://amda-main.s3.amazonaws.com/images/grad.jpg',
        alt: '',
    },
};

export default function CtaCalloutWithImage({ details = info }) {
    return (
        <div className="relative my-8">
            <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="overflow-hidden rounded-lg bg-gradient-to-r from-primary to-tertiary-darker shadow-xl lg:grid lg:grid-cols-2 lg:gap-4">
                    <div className="px-6 pb-12 pt-10 sm:px-16 sm:pt-16 lg:py-16 lg:pr-0 xl:px-20 xl:py-20">
                        <div className="lg:self-center">
                            <h2 id={
                                    details.title
                                        ? details.title
                                              .replace(/\s+/g, '-')
                                              .toLowerCase()
                                        : ''
                                }
                                className="text-3xl font-extrabold text-white sm:text-4xl"
                            >
                                <span className="">
                                    {details.title_first_half}{' '}
                                </span>
                                <span className="text-secondary3-lighter">
                                    {details.title_second_half}
                                </span>
                            </h2>
                            <p className="mt-4 text-lg leading-6 text-gray-50">
                                {details.body}
                            </p>
                            <div className="mt-8 flex flex-wrap">
                                <a
                                    href={
                                        details.cta_link ? details.cta_link : ''
                                    }
                                    className="inline-flex items-center rounded-md border border-transparent bg-white px-6 py-3 text-base font-bold text-primary shadow hover:text-primary-darkest"
                                >
                                    {details.cta_title}
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="aspect-w-5 aspect-h-3 md:aspect-w-2 md:aspect-h-1 -mt-6">
                        <img
                            className="translate-x-6 translate-y-6 transform rounded-md object-cover object-left-top sm:translate-x-16 lg:translate-y-20"
                            src={details.image && details.image.url}
                            alt={details.image && details.image.alt}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
