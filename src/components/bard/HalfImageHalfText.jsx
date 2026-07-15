import classNames from "../../lib/classNames";
import HtmlToReact from "html-to-react";
import CTAGroup from "./CTAGroup";

const htmlToReact = new HtmlToReact.Parser();

export default function HalfImageHalfText({ details }) {
	function headingType(type) {
		switch (type) {
			case "h2":
				return (
					<h2
						id={
							details.title
								? details.title
										.replace("&", "")
										.replace(/\s+/g, "-")
										.toLowerCase()
								: ""
						}
						className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
					>
						{details.title}
					</h2>
				);
			case "h3":
				return (
					<h3
						id={
							details.title
								? details.title
										.replace("&", "")
										.replace(/\s+/g, "-")
										.toLowerCase()
								: ""
						}
						className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl"
					>
						{details.title}
					</h3>
				);
			case "h4":
				return (
					<h4
						id={
							details.title
								? details.title
										.replace("&", "")
										.replace(/\s+/g, "-")
										.toLowerCase()
								: ""
						}
						className="text-2xl font-bold tracking-tight text-gray-900"
					>
						{details.title}
					</h4>
				);
			case "h5":
				return (
					<h5
						id={
							details.title
								? details.title
										.replace("&", "")
										.replace(/\s+/g, "-")
										.toLowerCase()
								: ""
						}
						className="text-xl font-bold tracking-tight text-gray-900"
					>
						{details.title}
					</h5>
				);
			default:
				return (
					<h2
						id={
							details.title
								? details.title
										.replace("&", "")
										.replace(/\s+/g, "-")
										.toLowerCase()
								: ""
						}
						className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
					>
						{details.title}
					</h2>
				);
		}
	}

	return (
		<div key={details.id} className="bg-white py-8 sm:py-12 z-0">
			<div className="mx-auto max-w-6xl px-6 lg:px-8">
				<div className="mx-auto grid max-w-2xl grid-cols-1 items-start gap-x-8 gap-y-16 sm:gap-y-24 lg:mx-0 lg:max-w-none lg:grid-cols-2">
					<div
						className={classNames(
							details.image_position ? "sm:order-last" : ""
						)}
					>
						<div className="items-center self-center justify-items-center relative overflow-hidden rounded-3xl bg-white px-6 pb-9 pt-64 shadow-2xl sm:px-12 lg:max-w-lg lg:px-8 lg:pb-8 xl:px-10 xl:pb-10">
							<img
								className="absolute inset-0 h-full w-full object-cover"
								src={details.image && details.image.url}
								alt={details.image && details.image.alt}
							/>
						</div>
					</div>
					<div>
						<div className="text-base leading-7 text-gray-700 lg:max-w-lg">
							<p className="text-base font-semibold leading-7 tracking-tight block bg-gradient-to-r from-fuchsia-800 to-secondary-lighter bg-clip-text text-transparent">
								{details.tagline}
							</p>
							{headingType(details.heading_type.value)}
							{/* <h2
								id={
									details.title
										? details.title
												.replace("&", "")
												.replace(/\s+/g, "-")
												.toLowerCase()
										: ""
								}
								className="mt-1 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
							>
								{details.title}
							</h2> */}
							<div className="max-w-xl">
								<div className="mt-2 cms">{htmlToReact.parse(details.body)}</div>
							</div>
						</div>
						<CTAGroup details={details} />
					</div>
				</div>
			</div>
		</div>
	);
}
