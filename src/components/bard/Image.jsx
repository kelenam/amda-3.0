import classNames from "../../lib/classNames";
import hexToVariables from "../../lib/constants";

export default function Image({ details }) {

	return (
		<div className="max-w-6xl mx-auto px-6 lg:px-8">
			<div className={classNames("flex", details.alignment ? details.alignment.key : "justify-center")}>
				<div className={classNames(details.size ? details.size.key : "w-full")}>
					<img
						src={details.image && details.image.url}
						alt={details.image && details.image.alt}
						className={classNames(
							"w-full rounded-xl",
							details.object_fit ? details.object_fit.key : "object-cover",
							details.aspect_ratio ? details.aspect_ratio.key : "aspect-auto",
							hexToVariables(details.background_color)
						)}
					/>
					{details.caption && (
						<p className="text-center text-sm text-gray-600">
							{details.caption}
						</p>
					)}
				</div>
			</div>
		</div>
	);
}
