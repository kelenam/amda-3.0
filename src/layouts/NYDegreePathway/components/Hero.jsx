import coverImage from '../images/fordham-15.png';
import { GridPattern } from './GridPattern';

function Testimonial() {
    return (
        <figure className="relative mx-auto max-w-xl text-center lg:mx-0 lg:text-left">
            <blockquote className="mt-2">
                <p className="font-display text-xl font-medium text-red-900"></p>
            </blockquote>
        </figure>
    );
}

export function Hero() {
    return (
        <header className="overflow-hidden bg-[#7E072A] lg:bg-transparent lg:px-5">
            <div className="mx-auto grid max-w-6xl grid-cols-1 grid-rows-[auto_1fr] gap-y-16 pt-16 md:pt-20 lg:grid-cols-12 lg:gap-y-20 lg:px-3 lg:pb-36 lg:pt-20 xl:py-28">
                <div className="relative flex items-end lg:col-span-5 lg:row-span-2">
                    <div className="absolute -bottom-12 -top-20 left-0 right-1/2 z-10 rounded-xl bg-primary text-white/10 md:bottom-8 lg:-inset-y-28 lg:left-[-100vw] lg:right-full lg:-mr-40">
                        <GridPattern
                            x="100%"
                            y="100%"
                            patternTransform="translate(112 64)"
                        />
                    </div>
                    <div className="relative z-10 mx-auto flex w-80 rounded-xl bg-slate-600 shadow-xl md:w-96 lg:w-auto">
                        <img
                            className="w-full rounded-lg border-4 border-white shadow-xl"
                            src={coverImage}
                            alt=""
                            priority
                        />
                    </div>
                </div>
                <div className="relative px-4 sm:px-6 lg:col-span-7 lg:pb-8 lg:pl-16 lg:pr-0 xl:pl-20">
                    <div className="text-white/20 lg:absolute lg:-top-32 lg:bottom-0 lg:left-[-100vw] lg:right-[-100vw] lg:block lg:bg-[#7E072A]">
                        <GridPattern
                            x="100%"
                            y="100%"
                            patternTransform="translate(112 64)"
                        />
                    </div>
                </div>
                <div className="bg-white pt-12 lg:col-span-7 lg:bg-transparent lg:pl-16 lg:pt-0 xl:pl-20">
                    <div className="mx-auto px-4 sm:px-6 md:max-w-2xl md:px-4 lg:px-0">
                        <h1 className="font-display pb-4 text-5xl font-extrabold text-slate-900 sm:text-4xl">
                            Earn Your Bachelor’s Degree in New York City
                        </h1>
                        <p className="mt-4 text-lg text-slate-600 sm:text-xl">
                            AMDA has partnered with Fordham University to create
                            an option for AMDA students to complete a fully
                            accredited Bachelor of Arts degree while staying in
                            New York City.
                        </p>
                        <p className="mt-4 text-lg text-slate-600 sm:text-xl">
                            This degree pathway leads seamlessly from AMDA’s
                            Conservatory programs into Fordham’s School of
                            Professional and Continuing Studies (PCS).
                        </p>
                        <p className="mt-4 font-extrabold text-slate-600 sm:text-xl">
                            Fordham Individualized Major Options for AMDA
                            Students:
                        </p>
                        <ul className="ml-6 mt-2 list-disc text-slate-600 sm:text-xl">
                            <li>Entertainment Business for the Performer</li>
                            <li>Psychology for the Performing Artist</li>
                            <li>
                                Social Media and Marketing for the Performer
                            </li>
                            <li>Public Relations for Entertainment</li>
                        </ul>
                        <div className="my-8 flex gap-4">
                            <a
                                className="mx-auto rounded-md border border-transparent bg-primary px-16 py-2.5 text-lg font-semibold text-white shadow-sm hover:bg-[#7E072A]"
                                href="https://explore.amda.edu/register/AMDAxFordham"
                            >
                                Submit Interest Form
                            </a>
                            {/* <a
                                className="rounded-md border border-transparent bg-primary px-9 py-2.5 font-semibold text-white shadow-sm hover:bg-[#7E072A]"
                                href="https://explore.amda.edu/register/AMDAxFordham"
                            >
                                Submit Interest Form
                            </a> */}
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
