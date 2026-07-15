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
			<section className="relative h-screen" allowfullscreen>
                <iframe src='https://vimeo.com/showcase/266005/embed2?autoplay=1' allow="fullscreen; autoplay"  autoplay webkitallowfullscreen mozallowfullscreen allowfullscreen frameborder='0' className="absolute top-0 left-0 w-full h-full"></iframe>
                {/* <div className="p-1/2 relative"><iframe src='https://vimeo.com/showcase/266005/embed2' allowfullscreen frameborder='0' className="absolute top-0 left-0 w-full h-full"></iframe></div> */}
			</section>
		</StandardLayout>
	);
}
