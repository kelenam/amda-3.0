import classNames from "@/Utilities/classNames";

export default function CTAGroup({ details }) {
	const alignment = {
		left_aligned: "justify-start",
		centered: "justify-center",
		right_aligned: "justify-end",
	}[details.display_options.value];
	/* Why this exists: Some link attributes return as 
	objects while others return as strings. Would cause 
	view blocking on a cta.link.url null case.
	*/
	let ctas = details.cta_group.map((cta) => {
		if (cta.link === null) {
			cta.link = { url: "#" };
			return cta;
		} else if (cta.link === "string") {
			cta.link = { url: cta.link };
			return cta;
		} else {
			return cta;
		}
	});
	return (
		<div
			className={classNames(
				alignment,
				details.margin_left ? "md:px-6 lg:px-8 xl:px-8 " : "",
				"mb-2 flex sm:flex-row flex-col flex-wrap max-w-6xl mx-auto text-center"
			)}
		>
			{ctas.map((cta, index) => (
				<a
					key={cta.id}
					target={cta.new_window ? "_blank" : ""}
					href={typeof cta.link === "string" ? cta.link : cta.link.url}
					className={classNames(
						`${cta.display_options.key}`,
						"m-1 sm:flex-0 m-w-1/2"
					)}
				>
					{cta.title}{" "}
					{cta.append_arrow ? <span aria-hidden="true">&rarr;</span> : <></>}
				</a>
			))}
		</div>
	);
}

