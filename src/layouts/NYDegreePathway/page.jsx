import { CurrentStudents } from './components/CurrentStudents';
import { Hero } from './components/Hero';
import { Introduction } from './components/Introduction';
import { LetsGo } from './components/LetsGo';
import { MajorsCurriculum } from './components/MajorsCurriculum';
import { NavBar } from './components/NavBar';
import { Pathway } from './components/Pathway';
import { ProgramOptions } from './components/ProgramOptions';

import StandardLayout from '@/Layouts/StandardLayout';

export default function NYDegreePathway() {
    const page_details = {
        title: 'NY Degree Pathway',
        display_title: 'NY Degree Pathway',
        tagline: '',
        hero_banner_type: {
            value: 'centered_simple',
        },
        page_nav: {},
    };
    return (
        <StandardLayout title={page_details.title}>
            <>
                <Hero />
                <NavBar />
                <Introduction />
                <Pathway />
                <MajorsCurriculum />
                <ProgramOptions />
                {/* <CurrentStudents /> */}
                <LetsGo />
            </>
        </StandardLayout>
    );
}
