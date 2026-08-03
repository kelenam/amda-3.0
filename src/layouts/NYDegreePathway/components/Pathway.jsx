import clsx from 'clsx';

import { Button } from './Button';
import { CheckIcon } from './CheckIcon';
import { Container } from './Container';
import { GridPattern } from './GridPattern';
import { SectionHeading } from './SectionHeading';

// function Year({ name, description, years, features, featured = false }) {
//     return (
//         <div
//             className={clsx(
//                 'relative px-4 py-16 sm:rounded-lg sm:px-10 md:py-12 lg:px-12',
//                 featured && 'bg-[#7E072A] sm:shadow-lg',
//             )}
//         >
//             {featured && (
//                 <div className="mask-[linear-gradient(white,transparent)] absolute inset-0 text-white/10">
//                     <GridPattern x="50%" y="50%" />
//                 </div>
//             )}
//             <div className="relative flex flex-col">
//                 <h3
//                     className={clsx(
//                         'mt-7 text-lg font-semibold tracking-tight',
//                         featured ? 'text-white' : 'text-slate-900',
//                     )}
//                 >
//                     {name}
//                 </h3>
//                 <p
//                     className={clsx(
//                         'mt-2 text-lg tracking-tight',
//                         featured ? 'text-white' : 'text-slate-600',
//                     )}
//                 >
//                     {description}
//                 </p>
//                 <p className="font-display order-first flex font-bold">
//                     <span
//                         className={clsx(
//                             'ml-1 mt-1 text-6xl tracking-tight',
//                             featured ? 'text-white' : 'text-slate-900',
//                         )}
//                     >
//                         {years}
//                     </span>
//                 </p>
//                 <div className="order-last mt-8">
//                     <ul
//                         role="list"
//                         className={clsx(
//                             '-my-2 divide-y text-base tracking-tight',
//                             featured
//                                 ? 'divide-white/10 text-white'
//                                 : 'divide-slate-200 text-slate-900',
//                         )}
//                     >
//                         {features.map((feature) => (
//                             <li key={feature} className="flex py-2">
//                                 <CheckIcon
//                                     className={clsx(
//                                         'h-8 w-8 flex-none',
//                                         featured
//                                             ? 'fill-white'
//                                             : 'fill-slate-600',
//                                     )}
//                                 />
//                                 <span className="ml-4">{feature}</span>
//                             </li>
//                         ))}
//                     </ul>
//                 </div>
//                 <Button
//                     href="https://explore.amda.edu/register/AMDAxFordham"
//                     color={featured ? 'white' : 'slate'}
//                     className="mt-8"
//                     aria-label="Interest Form"
//                 >
//                     Interest Form
//                 </Button>
//             </div>
//         </div>
//     );
// }

export function Pathway() {
    return (
        <section
            id="pathway"
            aria-labelledby="pathway-title"
            className="scroll-mt-14 pb-8 pt-16 sm:scroll-mt-32 sm:pb-10 sm:pt-20 lg:pb-16 lg:pt-32"
        >
            <Container>
                <SectionHeading number="1" id="pathway-title">
                    Pathway
                </SectionHeading>
                <p className="font-display mt-8 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                    The Roadmap
                </p>
                <p className="mt-4 max-w-xl text-lg tracking-tight text-slate-600">
                    Develop your foundation as an artist at AMDA and finish with a BA at Fordham while living in NYC.
                </p>
            </Container>
            <div className="mx-auto mt-16 max-w-5xl lg:px-6">
                <div className="grid bg-slate-50 sm:px-6 sm:pb-16 md:grid-cols-2 md:rounded-xl md:px-8 md:pt-16 lg:p-20">
                    <div
                        className='lg:px-12 bg-slate-200 relative px-4 py-16 sm:rounded-lg sm:px-10 sm:shadow-lg md:py-12'
                    >
                        <div className="mask-[linear-gradient(white,transparent)] absolute inset-0 text-white/10">
                            <GridPattern x="50%" y="50%" />
                        </div>
                        <div className="relative flex flex-col">
                            <h3
                                className={clsx(
                                    'mt-7 text-lg font-semibold tracking-tight text-slate-800',
                                )}
                            >
                                AMDA New York City
                            </h3>
                            {/* <p
                                className={clsx(
                                    'mt-2 text-lg tracking-tight text-slate-600',
                                )}
                            >
                                description
                            </p> */}
                            <p className="font-display order-first flex font-bold">
                                <span
                                    className={clsx(
                                        'ml-1 mt-1 text-6xl tracking-tight text-slate-800',
                                    )}
                                >
                                    Years 1–3
                                </span>
                            </p>
                            <div className="order-last mt-8">
                                <ul
                                    role="list"
                                    className={clsx(
                                        '-my-2 divide-y divide-slate-200 text-base tracking-tight text-slate-800',
                                    )}
                                >
                                    <li key="feature" className="flex py-2">
                                        <CheckIcon
                                            className={clsx(
                                                'h-8 w-8 flex-none fill-slate-800',
                                            )}
                                        />
                                        <span className="ml-4">
                                            Train in Acting, Acting for Camera,
                                            Musical Theatre, or Dance
                                        </span>
                                    </li>
                                    <li key="feature" className="flex py-2">
                                        <CheckIcon
                                            className={clsx(
                                                'h-8 w-8 flex-none fill-slate-800',
                                            )}
                                        />
                                        <span className="ml-4">
                                            Complete your Professional Certificate at AMDA New York in 4 semesters, then transfer to the Advanced Certificate for 2 additional semesters
                                        </span>
                                    </li>
                                    {/* <li key="feature" className="flex py-2">
                                        <CheckIcon
                                            className={clsx(
                                                'h-8 w-8 flex-none fill-slate-800',
                                            )}
                                        />
                                        <span className="ml-4">
                                            Complete your Advanced Certificate
                                            at AMDA New York in 6 semesters
                                        </span>
                                    </li> */}
                                </ul>
                            </div>
                            <Button
                                href="https://explore.amda.edu/portal/apply-ug"
                                color="primary"
                                className="mt-8 text-center"
                                aria-label="Interest Form"
                            >
                                Start My Application <br /> (New Students)
                            </Button>
                            <Button
                                href="https://explore.amda.edu/register/AMDAxFordham"
                                color="primary"
                                className="mt-2 text-center"
                                aria-label="Interest Form"
                            >
                                Submit Interest Form <br/> (Current Students)
                            </Button>
                        </div>
                    </div>
                    <div
                        className={clsx(
                            'relative sm:border-t-0 border-t-2 border-slate-50 bg-slate-200 px-4 py-16 sm:rounded-lg sm:px-10 sm:shadow-lg md:py-12 lg:px-12 ml-0 sm:ml-2',
                        )}
                    >
                        <div className="mask-[linear-gradient(white,transparent)] absolute inset-0 text-white/10">
                            <GridPattern x="50%" y="50%" />
                        </div>
                        <div className="relative flex flex-col">
                            <h3
                                className={clsx(
                                    'mt-7 text-lg font-semibold tracking-tight text-slate-800',
                                )}
                            >
                                Fordham University
                            </h3>
                            <p className="font-display order-first flex font-bold">
                                <span
                                    className={clsx(
                                        'ml-1 mt-1 text-6xl tracking-tight text-slate-800',
                                    )}
                                >
                                    Year 4
                                </span>
                            </p>
                            <div className="order-last mt-8">
                                <ul
                                    role="list"
                                    className={clsx(
                                        '-my-2 divide-y divide-white/10 text-base tracking-tight text-slate-800',
                                    )}
                                >
                                    <li key="feature" className="flex py-2">
                                        <CheckIcon
                                            className={clsx(
                                                'h-8 w-8 flex-none fill-slate-800',
                                            )}
                                        />
                                        <span className="ml-4">
                                            Transfer eligible AMDA credits
                                            directly into Fordham PCS
                                        </span>
                                    </li>
                                    <li key="feature" className="flex py-2">
                                        <CheckIcon
                                            className={clsx(
                                                'h-8 w-8 flex-none fill-slate-800',
                                            )}
                                        />
                                        <span className="ml-4">
                                            Complete your degree in as few as
                                            2–3 semesters of full-time study
                                        </span>
                                    </li>
                                    <li key="feature" className="flex py-2">
                                        <CheckIcon
                                            className={clsx(
                                                'h-8 w-8 flex-none fill-slate-800',
                                            )}
                                        />
                                        <span className="ml-4">
                                            Stay in AMDA housing while studying
                                            at Fordham
                                        </span>
                                    </li>
                                    <li key="feature" className="flex py-2">
                                        <CheckIcon
                                            className={clsx(
                                                'h-8 w-8 flex-none fill-slate-800',
                                            )}
                                        />
                                        <span className="ml-4">
                                            Graduate with a prestigious Bachelor
                                            of Arts degree
                                        </span>
                                    </li>
                                </ul>
                            </div>
                            <Button
                                href="https://explore.amda.edu/register/AMDAxFordham"
                                color="primary"
                                className="mt-8 text-center"
                                aria-label="Interest Form"
                            >
                                Submit Interest Form <br /> (AMDA Graduates)
                            </Button>
                        </div>
                    </div>
                    {/* <Year
                        name="AMDA New York City"
                        description=""
                        years="Years 1–3"
                        features={[
                            'Train in Acting, Acting for Camera, Musical Theatre, or Dance',
                            'Complete your Professional Certificate at AMDA New York in 4 Semesters',
                            'Complete your Advanced Certificate at AMDA New York in 2 Semesters',
                        ]}
                    />
                    <Year
                        featured
                        name="Fordham University"
                        description=""
                        years="Year 4 "
                        features={[
                            'Transfer all eligible AMDA credits directly into Fordham PCS',
                            'Complete your degree in as few as 2–3 semesters of full-time study',
                            'Stay in AMDA housing while studying at Fordham',
                            'Graduate with a prestigious Bachelor of Arts degree',
                        ]}
                    /> */}
                </div>
            </div>
        </section>
    );
}
