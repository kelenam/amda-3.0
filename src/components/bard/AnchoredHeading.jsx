export default function AnchoredHeading({ details }) {
	function headingType(type) {
		switch (type) {
			case "h2":
				return (
					<h2
						id={
							details.anchor_link_override
								? details.anchor_link_override
								: details.title
								? details.title
										.replace("&", "")
										.replace(/\s+/g, "-")
										.toLowerCase()
								: ""
						}
						className="text-3xl font-extrabold tracking-tight text-secondary2 sm:text-4xl"
					>
						{details.title}
					</h2>
				);
			case "h3":
				return (
					<h3
						id={
							details.anchor_link_override
								? details.anchor_link_override
								: details.title
								? details.title
										.replace("&", "")
										.replace(/\s+/g, "-")
										.toLowerCase()
								: ""
						}
						className="text-2xl sm:text-3xl font-bold text-secondary2"
					>
						{details.title}
					</h3>
				);
			case "h4":
				return (
					<h4
						id={
							details.anchor_link_override
								? details.anchor_link_override
								: details.title
								? details.title
										.replace("&", "")
										.replace(/\s+/g, "-")
										.toLowerCase()
								: ""
						}
						className="text-2xl font-bold text-secondary2"
					>
						{details.title}
					</h4>
				);
			case "h5":
				return (
					<h5
						id={
							details.anchor_link_override
								? details.anchor_link_override
								: details.title
								? details.title
										.replace("&", "")
										.replace(/\s+/g, "-")
										.toLowerCase()
								: ""
						}
						className="text-xl font-bold text-secondary2"
					>
						{details.title}
					</h5>
				);
			default:
				return (
					<h2
						id={
							details.anchor_link_override
								? details.anchor_link_override
								: details.title
								? details.title
										.replace("&", "")
										.replace(/\s+/g, "-")
										.toLowerCase()
								: ""
						}
						className="text-3xl font-extrabold tracking-tight text-secondary2 sm:text-4xl"
					>
						{details.title}
					</h2>
				);
		}
	}

	return (
		<div className="relative mx-auto max-w-6xl px-4 md:px-6 lg:px-8 xl:px-8">
			<div className="mt-12">
				<p className="tagline">{details.tagline}</p>
				{headingType(details.heading_type.value)}
			</div>
		</div>
	);
}
