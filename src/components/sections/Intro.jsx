import classNames from "../../utilities/classNames";
import NavSidebar from "../NavSidebar";
import NavSidebarMobile from "../NavSidebarMobile";

export default function Intro({ details }) {
	return (
		<div className="max-w-6xl mx-auto px-6">
			{/* Sidebar Nav - Mobile Version */}
			{details.page_nav.sidebar && details.page_nav.sidebar.length > 0 && (
				<NavSidebarMobile sidebar={details.page_nav.sidebar} />
			)}
			<div
				className={classNames(
					`flex ${
						details.page_nav.sidebar && details.page_nav.sidebar.length > 0
							? "justify-between flex-row-reverse"
							: ""
					}`,
				)}
			>
				{/* Sidebar Nav - Non-Mobile Version */}
				{details.page_nav.sidebar && details.page_nav.sidebar.length > 0 && (
					<NavSidebar details={details.page_nav.sidebar} />
				)}

				{/* Intro Section Content */}
				<div
					className={
						details.page_nav.sidebar && details.page_nav.sidebar.length > 0
							? "sm:mr-6 lg:mr-10"
							: ""
					}
				>
					<div>
						{details.tagline && (
							<h2
								className={classNames(
									"sm:pt-8 pt-4 tracking-tight text-gray-900 block bg-gradient-to-r from-primary-light to-tertiary-dark bg-clip-text text-transparent text-3xl sm:text-4xl font-light italic max-w-6xl",
								)}
							>
								{details.tagline}
							</h2>
						)}
						<div className={classNames("mt-6 text-lg leading-7")}>
							{details.body}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
