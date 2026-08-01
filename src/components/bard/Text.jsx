import HtmlToReact from "html-to-react";

const htmlToReact = new HtmlToReact.Parser();

export default function Text({ data }) {
	return (
		<div class="cms py-2 max-w-6xl mx-auto">
			{htmlToReact.parse(data.text)}
		</div>
	);
}
