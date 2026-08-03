import {
    Disclosure,
    DisclosureButton,
    DisclosurePanel,
} from '@headlessui/react';
import { MinusIcon, PlusIcon } from '@heroicons/react/24/outline';
import { Container } from './Container';
import { SectionHeading } from './SectionHeading';

const tableOfContents = {
    'Entertainment Business for the Performer': {
        'Sample Courses': [
            'Financial Accounting',
            'Managerial Accounting',
            'Financial Management',
            'Principles of Management',
            'Marketing Principles',
        ],
        'Possible Career Trajectories': [
            'Arts & Entertainment Manager – Manage performing artists, productions, or creative companies.',
            'Producer / Production Coordinator – Apply finance and management skills to live theatre, film, or digital media.',
            'Arts Nonprofit Administrator – Lead operations, development, or programming for cultural organizations.',
            'Entrepreneur / Creative Business Owner – Launch and grow performance-based ventures or media companies.',
            'Marketing & Business Analyst for Arts Industries – Use accounting and strategy to support entertainment companies.',
        ],
    },
    'Psychology for the Performing Artist': {
        'Sample Courses': [
            'Foundations of Psychology',
            'Law & Psychology',
            'Adolescent and Adult Psychology',
            'Organizational Psychology',
        ],
        'Possible Career Trajectories': [
            'Arts Therapist Pathway – Prepare for graduate study in counseling, drama therapy, or expressive arts therapy.',
            'Performance Coach / Mental Skills Trainer – Support performers in managing stress, focus, and confidence.',
            'Human Services / Case Management – Work with nonprofit or arts-based community organizations.',
            'Research Assistant / Academic Pathway – Apply statistics and psychology to arts-related or social science research.',
            'Talent Development & HR in Creative Industries – Bridge performer psychology with workforce and organizational growth.',
        ],
    },
    'Social Media and Marketing for the Performer': {
        'Sample Courses': [
            'Fundamentals of Communication and Media Studies',
            'Media Industries',
            'Intro to Digital Technologies & Emerging Media',
            'Public Relations',
        ],
        'Possible Career Trajectories': [
            'Social Media Manager for Artists / Productions – Build online audiences for performers, shows, or brands.',
            'Digital Content Creator / Influencer – Use AMDA performance training to thrive in creative media spaces.',
            'Marketing Strategist for Arts & Entertainment – Design campaigns for theatre, film, music, or dance companies.',
            'Brand Partnerships / Talent Promotion – Connect performers with sponsorships, collaborations, and PR opportunities.',
            'Communications Specialist – Manage messaging for creative organizations, nonprofits, or media companies.',
        ],
    },
    'Public Relations for Entertainment': {
        'Sample Courses': [
            'Fundamentals of Communication and Media Studies',
            'Public Relations',
            'Persuasion & Public Opinion',
            'Principles of Marketing',
        ],
        'Possible Career Trajectories': [
            'Publicist for Performers & Productions – Represent actors, musicians, or stage productions.',
            'Entertainment PR Specialist – Manage press campaigns for film, TV, or theatre releases.',
            'Corporate Communications Manager – Oversee storytelling for entertainment companies or arts nonprofits.',
            'Advertising & Promotions Coordinator – Create campaigns targeting arts and performance audiences.',
            'Media Relations & Event Manager – Handle press, community engagement, and visibility for cultural events.',
        ],
    },
};

export function ProgramOptions() {
    return (
        <section
            id="options"
            aria-labelledby="options-title"
            className="scroll-mt-14 py-16 sm:scroll-mt-32 sm:py-20 lg:py-32"
        >
            <Container>
                <SectionHeading number="3" id="options-title">
                    Program Options
                </SectionHeading>
                <p className="font-display mt-8 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                    Fordham Program Options for Advanced Certificate Graduates
                </p>
                <p className="mt-4 text-lg tracking-tight text-slate-700">
                    AMDA Advanced Certificate graduates can transfer into one of four Fordham’s Individualized Studies Majors detailed below.
                </p>
                <ol role="list" className="mt-16 space-y-10 sm:space-y-16">
                    {Object.entries(tableOfContents).map(([title, pages]) => (
                        <li key={title}>
                            <h3 className="font-display text-3xl font-bold tracking-tight text-slate-900">
                                {title}
                            </h3>
                            <ol
                                role="list"
                                className="mt-6 divide-y divide-slate-300/50 rounded-2xl bg-slate-50 px-6 py-3 text-base tracking-tight sm:px-8 sm:py-7"
                            >
                                {Object.entries(pages).map(
                                    ([title, content]) => (
                                        <Disclosure>
                                            <li key={title} className="py-3">
                                                <DisclosureButton className="group flex w-full items-start justify-between text-left text-gray-900">
                                                    <span className="justify-between pb-2 text-lg font-semibold text-slate-900 sm:text-xl">
                                                        {title}
                                                    </span>
                                                    <span className="ml-6 flex h-7 items-center">
                                                        <PlusIcon
                                                            aria-hidden="true"
                                                            className="size-6 group-data-[open]:hidden"
                                                        />
                                                        <MinusIcon
                                                            aria-hidden="true"
                                                            className="size-6 group-[:not([data-open])]:hidden"
                                                        />
                                                    </span>
                                                </DisclosureButton>
                                                <ul className="text-md list-disc pl-6">
                                                    <DisclosurePanel>
                                                        {content &&
                                                            content.map(
                                                                (item) => (
                                                                    <li className="py-1">
                                                                        {item}
                                                                    </li>
                                                                ),
                                                            )}
                                                    </DisclosurePanel>
                                                </ul>
                                            </li>
                                        </Disclosure>
                                    ),
                                )}
                            </ol>
                        </li>
                    ))}
                </ol>
            </Container>
        </section>
    );
}
