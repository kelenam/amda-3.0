import classNames from "../../lib/classNames";
import RenderBardComponent from "../../lib/RenderBardComponent";

export default function SideBySide({ details }) {
	const splitWidth = {
		leftThird: {left: "one-third col-span-3 ", right: "two-thirds col-span-9",},
		even: {left: "col-span-6", right: "col-span-6"},
		rightThird: {left: "two-thirds col-span-9", right: "one-third col-span-3"}
	}
	return (
		<section className="mt-12 relative mx-auto side-by-side max-w-6xl px-4 md:px-6 lg:px-8 xl:px-8">
			<div>
				<p className={classNames("tagline")}>
					{details.tagline && details.tagline}
				</p>
				<h2
					id={
						details.title
							? details.title.replace(/\s+/g, "-").toLowerCase()
							: ""
					}
					className="text-3xl font-extrabold tracking-tight text-secondary2 sm:text-4xl"
				>
					{details.title}
				</h2>
			</div>
			<div className="mx-auto grid max-w-2xl grid-cols-1 lg:mx-0 lg:max-w-none gap-x-4 md:grid-cols-12">
				<div className={classNames("left-side", splitWidth.even.left)}>
					{details.left_top.map((section) => RenderBardComponent(section))}
				</div>
				<div className={classNames("right-side", splitWidth.even.right)}>
					{details.right_bottom.map((section) => RenderBardComponent(section))}
				</div>
			</div>
		</section>
	);
}
