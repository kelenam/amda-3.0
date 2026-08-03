import entertainment from '../images/resources/entertainment-business.jpg';
import psychology from '../images/resources/psychology.jpg';
import publicRelations from '../images/resources/public-relations.jpg';
import socialMedia from '../images/resources/social-media.jpg';
import { Container } from './Container';
import { SectionHeading } from './SectionHeading';

const resources = [
    {
        title: 'Entertainment Business for the Performer',
        description:
            'Gain the financial and managerial knowledge every creative professional needs. This pathway covers accounting, management, and marketing principles.',
        image: entertainment,
    },
    {
        title: 'Psychology for the Performing Artist',
        description:
            'Explore the mind behind the artist. With courses in social psychology, law, and psychopathology, this pathway helps performers understand human behavior and apply it to their craft.',
        image: psychology
    },
    {
        title: 'Social Media and Marketing for the Performer',
        description:
            'Master the tools to grow your creative presence online. From digital tech to professional social media, you’ll learn strategies to market yourself and connect with audiences.',
        image: socialMedia
    },
    {
        title: 'Public Relations for Entertainment',
        description:
            'Learn how to build, manage, and promote brands in the entertainment world. This pathway combines communication, PR strategy, and media skills tailored for performers and creatives.',
        image: publicRelations
    }, 
];

export function MajorsCurriculum() {
    return (
        <section
            id="majors-curriculum"
            aria-labelledby="majors-curriculum-title"
            className="scroll-mt-14 py-16 sm:scroll-mt-32 sm:py-20 lg:py-32"
        >
            <Container>
                <SectionHeading number="2" id="majors-curriculum-title">
                    Majors & Curriculum
                </SectionHeading>
                <p className="font-display mt-8 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                    Available Majors & Core Curriculum
                </p>
                <p className="mt-4 text-lg tracking-tight text-slate-700">
                    All students complete six foundational Fordham courses: 
                   <i>Philosophy of Human Nature, </i>
                   <i>Faith and Critical Reason,Texts and Contexts, </i>
                   <i>Mathematical/Computational Reasoning, </i>
                   <i>Sacred Texts and Traditions, </i>
                   <i>Senior Values Seminar</i>. Alongside these, you’ll take major-specific courses in business, psychology, communication, media, and public relations — equipping you for a dynamic career in the arts and beyond.
                </p>
            </Container>
            <Container size="lg" className="mt-16">
                <ol
                    role="list"
                    className="-mx-3 grid grid-cols-1 gap-y-10 lg:grid-cols-4 lg:text-center xl:-mx-12 xl:divide-x xl:divide-slate-400/20"
                >
                    {resources.map((resource) => (
                        <li
                            key={resource.title}
                            className="grid auto-rows-min grid-cols-1 items-center gap-4 px-3 sm:grid-cols-2 sm:gap-y-4 lg:grid-cols-1 xl:px-12"
                        >
                            <img
                                className="relative h-48 w-full overflow-hidden rounded-2xl object-cover shadow-lg sm:h-60 lg:h-40"
                                src={resource.image}
                            />
                            <div>
                                <h3 className="text-lg font-medium tracking-tight text-slate-900 ">
                                    {resource.title}
                                </h3>
                                <p className="mt-2 text-sm text-slate-600">
                                    {resource.description}
                                </p>
                            </div>
                        </li>
                    ))}
                </ol>
            </Container>
        </section>
    );
}
