import iconImage from '../images/resources/newyork.jpg';
import { GridPattern } from './GridPattern';
import { SectionHeading } from './SectionHeading';

function XIcon(props) {
    return (
        <svg aria-hidden="true" viewBox="0 0 24 24" {...props}>
            <path d="M13.6823 10.6218L20.2391 3H18.6854L12.9921 9.61788L8.44486 3H3.2002L10.0765 13.0074L3.2002 21H4.75404L10.7663 14.0113L15.5685 21H20.8132L13.6819 10.6218H13.6823ZM11.5541 13.0956L10.8574 12.0991L5.31391 4.16971H7.70053L12.1742 10.5689L12.8709 11.5655L18.6861 19.8835H16.2995L11.5541 13.096V13.0956Z" />
        </svg>
    );
}

export function LetsGo() {
    return (
        <section
            id="lets-go"
            aria-labelledby="lets-go-title"
            className="relative scroll-mt-14 pb-3 pt-8 sm:scroll-mt-32 sm:pb-16 sm:pt-10 lg:pt-16"
        >
            <div className="mask-[linear-gradient(transparent,white)] absolute inset-x-0 bottom-0 top-1/2 text-slate-900/10">
                <GridPattern x="50%" y="100%" />
            </div>
            <div className="relative mx-auto max-w-5xl pt-16 sm:px-6">
                <div className="sm:rounded-xl bg-slate-50 pt-px">
                    <div className="relative mx-auto -mt-16 h-44 w-44 overflow-hidden rounded-full bg-slate-200 md:float-right md:h-64 md:w-64 md:[shape-outside:circle(40%)] lg:mr-20 lg:h-72 lg:w-72">
                        <img
                            className="absolute inset-0 h-full w-full object-cover"
                            src={iconImage}
                            alt=""
                            sizes="(min-width: 1024px) 18rem, (min-width: 768px) 16rem, 11rem"
                        />
                    </div>
                    <div className="px-4 py-10 sm:px-10 sm:py-16 md:py-20 lg:px-20 lg:py-32">
                        <SectionHeading number="4" id="lets-go-title">
                            Let's Go!
                        </SectionHeading>
                        <p className="font-display mt-8 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                            Stay in New York City. <br /> Train at AMDA. <br />
                            Graduate from Fordham.
                        </p>

                        <p className="mt-8 text-lg tracking-tight text-slate-700">
                            <span className="block text-3xl font-extrabold">
                                Still Have Questions?
                            </span>
                            For questions about the AMDA Pathway and how you can
                            be eligible, please email{' '}
                            <a
                                href="mailto:fordham@amda.edu"
                                className="text-[#7E072A]"
                            >
                                fordham@amda.edu
                            </a>.
                        </p>
                        <div>
                            <p className="mt-8 text-lg tracking-tight text-slate-700">
                                <span className="block text-3xl font-extrabold text-[#7E072A]">
                                    Ready to Get Started?{' '}
                                </span>
                               Submit your interest form below and a member of our admissions team will contact you to answer all of your questions and help you with next steps.
                            </p>
                            <div className="mt-6 flex gap-4">
                                <a
                                    className="mx-auto rounded-md border border-transparent bg-[#7E072A] px-16 py-2.5 text-lg font-semibold text-white shadow-sm hover:bg-primary"
                                    href="https://explore.amda.edu/register/AMDAxFordham"
                                >
                                    Submit Interest Form
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
