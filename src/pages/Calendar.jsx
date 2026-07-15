import StandardLayout from '@/Layouts/StandardLayout';

export default function Jobs() {
    const page_details = {
        title: 'Cal',
        display_title: 'Cal',
        tagline: '',
        hero_banner_type: {
            value: 'centered_simple',
        },
        page_nav: {},
    };
    return (
        <StandardLayout title={page_details.title}>
            <iframe className="sm:max-w-7xl mx-auto w-full h-[820px] my-12 border" src="https://outlook.office365.com/calendar/published/27c9cc89fa6c42cbb7100f8b22e41210@amda.edu/b6c7c9d61ecb43f1a1350c88c65956262840002160091077837/calendar.html"></iframe>
        </StandardLayout>
    );
}
