import HtmlToReact from "html-to-react";
import CTAGroup from "../components/bard/CTAGroup";
import VideoEmbed from "../components/bard/VideoEmbed";
import AnchoredHeading from "../components/bard/AnchoredHeading";
import Image from "../components/bard/Image";

const htmlToReact = new HtmlToReact.Parser();

export function RenderIntroComponent(section) {
	switch (section.type) {
		case "text":
			return (
				<div className="py-2 max-w-6xl mx-auto cms" key={section.id}>
					{htmlToReact.parse(section.text)}
				</div>
			);
		case "anchored_heading":
			return <AnchoredHeading key={section.id} details={section} />;
		case "cta_group":
			return <CTAGroup key={section.id} details={section} />;
		case "image":
			return <Image key={section.id} details={section} />;
		case "video_embed":
			return <VideoEmbed key={section.id} details={section} />;
		default:
			return (
				<div className="py-2 max-w-6xl mx-auto cms" key={section.id}>
					{htmlToReact.parse(section.text)}
				</div>
			);
	}
}

export default function RenderBardIntro({ sections, dynamicContent }) {
	return sections.map((section, i) =>
		RenderIntroComponent(section, dynamicContent, false, i),
	);
}
