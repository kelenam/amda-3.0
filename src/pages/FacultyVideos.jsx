import StandardLayout from "@/Layouts/StandardLayout";
import HeadingBanner from "@/Components/HeadingBanners/HeadingBanner";
import useScript from "@/Utilities/useScript";

export default function Jobs() {
	const page_details = {
		title: "Videos",
		display_title: "Videos",
        tagline: "",
		hero_banner_type: {
			value: "centered_simple",
		},
		page_nav: {},
	};
	return (
		<StandardLayout title={page_details.title}>
			<section className="relative h-screen">
                <iframe src='https://vimeo.com/showcase/1203050/embed2?autoplay=1' autoplay allowfullscreen allow="fullscreen; autoplay" frameborder='0' className="absolute top-0 left-0 w-full h-full"></iframe>
			</section>
		</StandardLayout>
	);
}
