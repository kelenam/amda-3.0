import CTAGroup from '../components/bard/CTAGroup';
import HtmlToReact from 'html-to-react';

const htmlToReact = new HtmlToReact.Parser();

export default function CenteredCallout({ details }) {
    return details.dark ? (
        <div className="bg-white">
            <div className="mx-auto max-w-7xl px-6 py-14 sm:px-6 sm:py-20">
                <div className="relative isolate overflow-hidden bg-gray-900 px-6 py-24 text-center shadow-2xl sm:rounded-3xl sm:px-16">
                    <p className="tagline">{details.tagline}</p>
                    <h2
                        id={
                            details.title
                                ? details.title
                                      .replace(/\s+/g, '-')
                                      .toLowerCase()
                                : ''
                        }
                        className="mx-auto max-w-4xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
                    >
                        {details.title}
                    </h2>
                    {details.body && (
                        <p className="mx-auto mt-6 max-w-4xl text-lg leading-8 text-gray-300">
                            {htmlToReact.parse(details.body)}
                        </p>
                    )}
                    <div className="mt-8 flex items-center justify-center gap-x-6">
                        <CTAGroup details={details} />
                    </div>
                    <svg
                        viewBox="0 0 1024 1024"
                        className="absolute left-1/2 top-1/2 -z-10 h-[64rem] w-[64rem] -translate-x-1/2 [mask-image:radial-gradient(closest-side,white,transparent)]"
                        aria-hidden="true"
                    >
                        <circle
                            cx={512}
                            cy={512}
                            r={512}
                            fill="url(#827591b1-ce8c-4110-b064-7cb85a0b1217)"
                            fillOpacity="0.7"
                        />
                        <defs>
                            <radialGradient id="827591b1-ce8c-4110-b064-7cb85a0b1217">
                                <stop stopColor="#7775D6" />
                                <stop offset={1} stopColor="#E935C1" />
                            </radialGradient>
                        </defs>
                    </svg>
                </div>
            </div>
        </div>
    ) : (
        <div className="bg-white">
            <div className="px-6 py-14 sm:px-6 sm:py-20 lg:px-6">
                <div className="mx-auto max-w-4xl text-center">
                    <p className="tagline">{details.tagline}</p>
                    <h2
                        id={
                            details.title
                                ? details.title
                                      .replace(/\s+/g, '-')
                                      .toLowerCase()
                                : ''
                        }
                        className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
                    >
                        {details.title}
                    </h2>
                    <p className="mx-auto mt-6 max-w-4xl text-lg leading-8 text-gray-600">
                        {htmlToReact.parse(details.body)}
                    </p>
                    <div className="mt-6 flex items-center justify-center gap-x-6">
                        <CTAGroup details={details} />
                    </div>
                </div>
            </div>
        </div>
    );
}
