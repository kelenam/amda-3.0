/*
const schema = {
   title: "string",
   type: "h2",
   tagline: "string",
   anchor_link_override: "string",
}
*/
export default function AnchoredHeading({ data }) {
	function headingType(type) {
		switch (type) {
			case "h2":
				return (
					<h2
						id={
							data.anchor_link_override
								? data.anchor_link_override
								: data.title
									? data.title
											.replace("&", "")
											.replace(/\s+/g, "-")
											.toLowerCase()
									: ""
						}
						className="text-3xl font-extrabold tracking-tight text-secondary2 sm:text-4xl"
					>
						{data.title}
					</h2>
				);
			case "h3":
				return (
					<h3
						id={
							data.anchor_link_override
								? data.anchor_link_override
								: data.title
									? data.title
											.replace("&", "")
											.replace(/\s+/g, "-")
											.toLowerCase()
									: ""
						}
						className="text-2xl sm:text-3xl font-bold text-secondary2"
					>
						{data.title}
					</h3>
				);
			case "h4":
				return (
					<h4
						id={
							data.anchor_link_override
								? data.anchor_link_override
								: data.title
									? data.title
											.replace("&", "")
											.replace(/\s+/g, "-")
											.toLowerCase()
									: ""
						}
						className="text-2xl font-bold text-secondary2"
					>
						{data.title}
					</h4>
				);
			case "h5":
				return (
					<h5
						id={
							data.anchor_link_override
								? data.anchor_link_override
								: data.title
									? data.title
											.replace("&", "")
											.replace(/\s+/g, "-")
											.toLowerCase()
									: ""
						}
						className="text-xl font-bold text-secondary2"
					>
						{data.title}
					</h5>
				);
			default:
				return (
					<h2
						id={
							data.anchor_link_override
								? data.anchor_link_override
								: data.title
									? data.title
											.replace("&", "")
											.replace(/\s+/g, "-")
											.toLowerCase()
									: ""
						}
						className="text-3xl font-extrabold tracking-tight text-secondary2 sm:text-4xl"
					>
						{data.title}
					</h2>
				);
		}
	}

	return (
		<div className="mt-8 max-w-6xl mx-auto">
			<p className="tagline g-linear-to-r from-primary-light to-secondary-dark bg-clip-text text-transparent">
				{data.tagline}
			</p>
			{headingType(data.type)}
		</div>
	);
}
