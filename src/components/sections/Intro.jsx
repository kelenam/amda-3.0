import classNames from "../../lib/classNames";
import NavSidebar from "../../archived/NavSidebar";
import NavSidebarMobile from "../NavSidebarMobile";
import Html2React from "html-to-react";

const html2React = new Html2React.Parser();

export default function Intro({ data }) {
	{console.log(data)}
	return (
		<div className="max-w-5xl mx-auto px-4 md:px-6 lg:px-8 xl:px-8">
			{/* Sidebar Nav - Mobile Version */}
			{data.page_nav.sidebar && data.page_nav.sidebar.length > 0 && (
				<NavSidebarMobile sidebar={data.page_nav.sidebar} />
			)}
			<div
				className={classNames(
					`flex ${
						data.page_nav.sidebar && data.page_nav.sidebar.length > 0
							? "justify-between flex-row-reverse"
							: ""
					}`,
				)}
			>
				{/* Sidebar Nav - Non-Mobile Version */}
				{data.page_nav.sidebar && data.page_nav.sidebar.length > 0 && (
					<NavSidebar data={data.page_nav.sidebar} />
				)}

				{/* Intro Section Content */}
				<div
					className={
						data.page_nav.sidebar && data.page_nav.sidebar.length > 0
							? "sm:mr-6 lg:mr-10"
							: ""
					}
				>
					<div>
						{data.tagline && (
							<h2
								className={classNames(
									"sm:pt-8 pt-4 tracking-tight block bg-gradient-to-r from-primary-light to-tertiary-dark bg-clip-text text-transparent text-3xl sm:text-4xl font-light italic max-w-6xl",
								)}
							>
								{data.tagline}
							</h2>
						)}
						<div className={classNames("mt-6 text-lg leading-7")}>
							{html2React.parse(data.body)}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
