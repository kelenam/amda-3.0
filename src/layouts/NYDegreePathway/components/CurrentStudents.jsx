import { Container } from './Container';
import { SectionHeading } from './SectionHeading';

export function CurrentStudents() {
    return (
        <section
            id="current-students"
            className="scroll-mt-14 py-16 sm:scroll-mt-32 sm:py-20 lg:py-32"
        >
            <Container className="text-lg tracking-tight text-slate-700">
                <SectionHeading number="4" id="current-students-title">
                    Current Students
                </SectionHeading>
                <p className="font-display mt-8 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                    A Message to Current AMDA Students
                </p>
                {/* <p className="mt-4">
                    This partnership is more than a pathway—it’s a launchpad.
                    You’ll combine AMDA’s world-class performing arts training
                    with the academic prestige of a Fordham BA, setting you up
                    for success as a performer, entrepreneur, creator, and
                    leader in the arts and beyond.
                </p> */}
                <div className="mt-8">
                    <p>
                        If you’re a prospective NY student, 1st, 2nd, 3rd, or
                        4th semester NY student, the key is to stay for
                        Semesters 5 & 6 to earn your Advanced Certificate. This
                        is your ticket to Fordham. Without the Advanced
                        Certificate, credits will not transfer.
                    </p>
                    <p className="pt-4">
                        <strong>Semesters 5 & 6 give you:</strong>
                    </p>
                    <ul role="list" className="list-disc space-y-3 py-1 pl-5">
                        <li>Advanced performance training</li>
                        <li>
                            Expanded electives and stage/camera opportunities
                        </li>
                        <li>
                            Direct eligibility to enter Fordham PCS and complete
                            your B.A.
                        </li>
                    </ul>
                </div>
            </Container>
        </section>
    );
}
