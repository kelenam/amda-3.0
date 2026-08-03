import { Container } from './Container';

export function Introduction() {
    return (
        <section
            id="introduction"
            aria-label="Introduction"
            className="border-b-2 pb-12 pt-20 sm:pb-16 md:pt-36"
        >
            <Container className="text-lg tracking-tight text-slate-700">
                <h3 className="font-display text-5xl font-bold tracking-tight text-slate-900">
                    <span className="text-primary">Start at AMDA</span>.{' '}
                    <span className="text-[#7E072A]">Finish at Fordham</span>.
                </h3>
                <p className="mt-4">
                This partnership is more than a pathway — it’s a launchpad. You’ll combine AMDA’s world-class performing arts training with the academic prestige of a Fordham Bachelor of Arts Degree, setting you up for success as a performer, entrepreneur, creator, and leader in the arts and beyond.
                </p>
                <div className="mt-8">
                    <h2 className="text-2xl font-bold">
                        Why This Pathway Stands Out
                    </h2>
                    <ul role="list" className="space-y-3">
                        <li>
                            <span className="font-bold text-primary-dark">
                                Complete Credit Transfer: 
                            </span>{' '}
                            All eligible AMDA credits (as assessed by Fordham PCS).
                        </li>
                        <li>
                            <span className="font-bold text-primary-dark">
                                Stay in NYC:
                            </span>{' '}
                             Keep your AMDA housing while studying nearby at Fordham New York. For additional information on housing opportunities, please contact <a href="mailto:HousingRentals@amda.edu">HousingRentals@amda.edu</a>. 
                        </li>
                        <li>
                            <span className="font-bold text-primary-dark">
                                Performer-Focused Majors:
                            </span>{' '}
                            Programs designed for artists ready to expand their careers.
                        </li>
                        <li>
                            <span className="font-bold text-primary-dark">
                                Accelerated Timeline:
                            </span>{' '}
                            Complete your Fordham BA in as little as 2-3 full-time semesters.
                        </li>
                        <li>
                            <span className="font-bold text-primary-dark">
                               Fordham Access: 
                            </span>{' '}
                            Fordham’s faculty, career services, libraries, and alumni network will all be available to you. 
                        </li>
                    </ul>
                </div>
            </Container>
        </section>
    );
}
