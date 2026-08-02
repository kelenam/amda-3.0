import HtmlToReact from "html-to-react";

const htmlToReact = new HtmlToReact.Parser();

export default function Text({ details }) {
	return (
		<div class="cms py-2 max-w-6xl mx-auto px-4 md:px-6 lg:px-8 xl:px-8">
			{htmlToReact.parse(details.text)}
		</div>
	);
}
