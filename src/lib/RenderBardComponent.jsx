import HtmlToReact from "html-to-react";

import AnchoredHeading from "../components/bard/AnchoredHeading";
// import AccordionSection from "../components/bard/AccordionSection";
import BackgroundImageWithDetailOverlay from "../components/bard/BackgroundImageWithDetailOverlay";
import CenteredCallout from "../components/bard/CenteredCallout";
import CenteredStatementWithAccentBG from "../components/bard/CenteredStatementWithAccentBG";
import CompactWideCallout from "../components/bard/CompactWideCallout";
import CtaCalloutWithImage from "../components/bard/CtaCalloutWithImage";
import CTAGroup from "../components/bard/CTAGroup";
import FourColumnsImageAndTextCards from "../components/bard/FourColumnsImageAndTextCards";
import FullWidthAccordionListSection from "../components/bard/FullWidthAccordionListSection";
import AdmissionRequirementsList from "../components/bard/AdmissionRequirementsList";
import HalfImageHalfText from "../components/bard/HalfImageHalfText";
import HalfTextQuadrantHalfImage from "../components/bard/HalfTextQuadrantHalfImage";
import ImagesWithDetails from "../components/bard/ImagesWithDetails";
// import NewsArticlePreviews from "../components/NewsArticlePreviews";
import ScrollingCards from "../components/bard/ScrollingCards";
// import ScrollingCarousel from "../components/bard/ScrollingCarousel";
// import SideBySide from "../components/bard/SideBySide";
// import SlateEmbed from "../components/bard/SlateEmbed";
// import SplitCarousel from "../components/bard/SplitCarousel";
import StatsWithBackground from "../components/bard/StatsWithBackground";
import LinkableStatsWithBackground from "../components/bard/LinkableStatsWithBackground";
import TabbedSectionCards from "../components/bard/TabbedSectionCards";
import TwoColumnImageCards from "../components/bard/TwoColumnImageCards";
import TestimonialsGrid from "../components/bard/TestimonialsGrid";
import ThreeColumnsWithHeader from "../components/bard/ThreeColumnsWithHeader";
import ThreeColumnsWithImages from "../components/bard/ThreeColumnsWithImages";
import ThreeColumnsWithBackground from "../components/bard/ThreeColumnsWithBackground";
import VideoEmbed from "../components/bard/VideoEmbed";
import VideoGallery from "../components/bard/VideoGallery";
// import WithSidebar from "../components/bard/WithSidebar";
import Image from "../components/bard/Image";

const htmlToReact = new HtmlToReact.Parser();

export function DelegateBardComponent(section, dynamicContent = {}, needsFetch, index) {
	switch (section.type) {
		case "text":
			return (
				<div
					className="cms py-2 max-w-6xl mx-auto px-4 md:px-6 lg:px-8 xl:px-8"
					key={section.id}
				>
					{htmlToReact.parse(section.text)}
				</div>
			);
		case "anchored_heading":
			return (
				<AnchoredHeading key={section.id} details={section} />
			);
		// case "side_by_side":
		// 	return <SideBySide key={section.id} details={section} />;
		case "accordion":
			return (
				<AccordionSection key={section.id} details={section} index={index} client:load />
			);
		case "stats_with_background":
			return (
				<StatsWithBackground key={section.id} details={section} />
			);
		case "linkable_stats_with_background":
			return (
				<LinkableStatsWithBackground key={section.id} details={section} />
			);
		case "centered_callout":
			return (
				<CenteredCallout key={section.id} details={section} />
			);
		case "half_text_half_image":
			return (
				<HalfImageHalfText key={section.id} details={section} />
			);
		case "half_text_quadrant_half_image":
			return (
				<HalfTextQuadrantHalfImage
					key={section.id}
					details={section}
				/>
			);
		case "testimonials_grid":
			return (
				<TestimonialsGrid
					key={section.id}
					details={section}
					testimonials={dynamicContent}
				/>
			);
		case "three_columns_with_header":
			return (
				<ThreeColumnsWithHeader
					key={section.id}
					details={section}
				/>
			);
		case "three_columns_with_background":
			return (
				<ThreeColumnsWithBackground
					key={section.id}
					details={section}
				/>
			);
		case "three_columns_with_images":
			return (
				<ThreeColumnsWithImages
					key={section.id}
					details={section}
				/>
			);
		case "background_image_with_detail_overlay":
			return (
				<BackgroundImageWithDetailOverlay
					key={section.id}
					details={section}
				/>
			);
		case "cta_group":
			return <CTAGroup key={section.id} details={section} />;
		case "image":
			return (
				<Image key={section.id} details={section} />
			);
		case "images_with_details":
			return (
				<ImagesWithDetails key={section.id} details={section} />
			);
		case "scrolling_cards":
			return (
				<ScrollingCards key={section.id} details={section} />
			);
		case "cta_callout_with_image":
			return (
				<CtaCalloutWithImage key={section.id} details={section} />
			);
		// case "scrolling_carousel":
		// 	return (
		// 		<ScrollingCarousel key={section.id} details={section} />
		// 	);
		case "two_column_image_cards":
			return (
				<TwoColumnImageCards key={section.id} details={section} />
			);
		case "split_carousel":
			return <SplitCarousel key={section.id} details={section} needsFetch={false}/>;
		// case "featured_news_articles":
		// 	return (
		// 		<NewsArticlePreviews
		// 			key={section.id}
		// 			details={section}
		// 			news={dynamicContent}
		// 		/>
		// 	);
		case "centered_statement_with_accent_bg":
			return (
				<CenteredStatementWithAccentBG
					key={section.id}
					details={section}
				/>
			);
		case "four_columns_image_and_text_cards":
			return (
				<FourColumnsImageAndTextCards
					key={section.id}
					details={section}
				/>
			);
		case "compact_wide_callout":
			return (
				<CompactWideCallout key={section.id} details={section} />
			);
		case "full_width_accordion_list_section":
			return (
				<FullWidthAccordionListSection
					key={section.id}
					details={section}
				/>
			);
		case "tabbed_section_cards":
			return (
				<TabbedSectionCards key={section.id} details={section} />
			);
		case "video_embed":
			return <VideoEmbed key={section.id} details={section} />;
		case "video_gallery":
			return <VideoGallery key={section.id} details={section} />;
		// case "slate_embed":
		// 	return <SlateEmbed key={section.id} details={section} />;
		case "with_sidebar":
			return <WithSidebar key={section.id} details={section} />;
		case "admission_requirements_list":
			return <AdmissionRequirementsList key={section.id} details={section} />;
		default:
			return (
				<div
					className="py-2 max-w-6xl px-6 lg:px-8 mx-auto cms"
					key={section.id}
				>
					{htmlToReact.parse(section.text)}
				</div>
			);
	}
}

export default function RenderBardComponent({ sections, dynamicContent }) {
  return sections.map((section, i) =>
    DelegateBardComponent(section, dynamicContent, false, i)
  );
}