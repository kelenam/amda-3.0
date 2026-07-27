import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import HtmlToReact from "html-to-react";
import classNames from "./classNames";
import RenderBardIntro from "./RenderBardIntro";
import { BANNER_FALLBACK } from "./constants";

const htmlToReact = new HtmlToReact.Parser();

export function HeadingDefault({ details }) {
	return (
		<div>
			<div className="relative isolate overflow-hidden bg-black py-24 sm:py-32">
				<img
					src={details.hero_image ? details.hero_image.url : BANNER_FALLBACK}
					alt={
						details.hero_image
							? details.hero_image.alt
							: "abstract dark fuchsia colored swirled background"
					}
					className="absolute inset-0 -z-10 h-full w-full object-cover opacity-55"
				/>
				<div className="mx-auto max-w-7xl px-6 lg:px-8">
					<div className="mx-auto max-w-5xl lg:mx-0">
						<h1 className="text-6xl sm:text-7xl font-bold tracking-tight text-white">
							{details.display_title ? details.display_title : details.title}
						</h1>
					</div>
				</div>
			</div>
            {console.log('default')}
			{details.page_nav && details.page_nav.breadcrumbs.length > 0 && (
				<div className="max-w-6xl mx-auto px-6">
					<nav className="sm:hidden" aria-label="Back">
						<a
							href={
								details.page_nav.breadcrumbs[
									details.page_nav.breadcrumbs.length - 1
								].link.url
							}
							className="flex items-center text-sm font-medium text-secondary hover:text-secondary-lighter pt-10 pb-2"
						>
							<ChevronLeftIcon
								className="-ml-1 mr-1 h-5 w-5 flex-shrink-0 text-primary-lighter"
								aria-hidden="true"
							/>
							Back
						</a>
					</nav>
					<nav className="hidden sm:flex px-1 " aria-label="Breadcrumb">
						<ol role="list" className="flex items-center space-x-4 pt-12 pb-2">
							<li key="Home">
								<div className="flex items-center">
									<a
										href="/"
										className="text-sm font-medium text-secondary hover:text-secondary-lighter"
									>
										Home
									</a>
									<ChevronRightIcon
										className="ml-2 h-5 w-5 flex-shrink-0 text-secondary-dark"
										aria-hidden="true"
									/>
								</div>
							</li>
							{details.page_nav.breadcrumbs.map((item, index) => (
								<li key={item.id}>
									<div className="flex items-center">
										{index <= 0 ? (
											<a
												href={item.link}
												className="text-sm font-medium text-secondary hover:text-secondary-lighter"
											>
												{item.title}
											</a>
										) : (
											<div className="flex items-center">
												<ChevronRightIcon
													className="h-5 w-5 flex-shrink-0 text-secondary-dark"
													aria-hidden="true"
												/>
												<a
													href={item.link}
													className="ml-4 text-sm font-medium text-secondary hover:text-secondary-lighter"
												>
													{item.title}
												</a>
											</div>
										)}
									</div>
								</li>
							))}
							<li>
								{" "}
								<div className="flex items-center">
									<ChevronRightIcon
										className="h-5 w-5 flex-shrink-0 text-secondary-dark"
										aria-hidden="true"
									/>
									<p className="ml-4 text-sm font-semibold text-fuchsia-950">
										{details.display_title
											? details.display_title
											: details.title}
									</p>
								</div>
							</li>
						</ol>
					</nav>
				</div>
			)}
		</div>
	);
}
export function HeadingCenteredSimple({ details }) {
	return (
		<div className="bg-slate-50 px-6 py-6 sm:pt-16 sm:pb-12 lg:px-8">
			<div className="mx-auto max-w-3xl text-center">
				<p className="tagline">{details.tagline && details.tagline}</p>
				<h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
					{details.display_title ? details.display_title : details.title}
				</h1>
				<div className="mt-4 text leading-6 text-gray-600 html">
					{details.intro && htmlToReact.parse(details.intro)}
				</div>
			</div>
		</div>
	);
}
export function HeadingWithIntro({ details }) {
	return (
		<div className="bg-white">
			<div className="relative">
				<div className="absolute inset-0">
					<img
						className="w-full h-full object-cover"
						src={details.hero_image ? details.hero_image.url : BANNER_FALLBACK}
						alt={
							details.hero_image
								? details.hero_image.alt
								: "abstract dark fuchsia colored swirled background"
						}
					/>
					<div
						className="absolute inset-0 bg-gray-800"
						style={{ mixBlendMode: "multiply" }}
						aria-hidden="true"
					/>
				</div>
				<div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:flex lg:justify-between pt-16 pb-12 sm:py-20">
					<div className="flex flex-col pr-4">
						<h1 className="text-sm font-semibold tracking-wide uppercase p-1">
							<span className="bg-gradient-to-r to-secondary-lightest from-primary-light bg-clip-text text-transparent">
								{details.tagline && details.tagline}
							</span>
						</h1>
						<h1 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl lg:text-6xl">
							{details.display_title ? details.display_title : details.title}
						</h1>
						<div className="mt-4 max-w-3xl sm:text-xl text-lg text-gray-300">
							{details.intro && htmlToReact.parse(details.intro)}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
export function HeadingWithMultipleImages({ details }) {
    return (
        <div className="bg-white">
            <main className="isolate">
                {/* Hero section */}
                <div className="relative isolate -z-10">
                    <svg
                        className="absolute inset-x-0 top-0 -z-10 h-[64rem] w-full stroke-gray-200 mask-[radial-gradient(32rem_32rem_at_center,white,transparent)]"
                        aria-hidden="true"
                    >
                        <defs>
                            <pattern
                                id="1f932ae7-37de-4c0a-a8b0-a6e3b4d44b84"
                                width={200}
                                height={200}
                                x="50%"
                                y={-1}
                                patternUnits="userSpaceOnUse"
                            >
                                <path d="M.5 200V.5H200" fill="none" />
                            </pattern>
                        </defs>
                        <svg
                            x="50%"
                            y={-1}
                            className="overflow-visible fill-gray-50"
                        >
                            <path
                                d="M-200 0h201v201h-201Z M600 0h201v201h-201Z M-400 600h201v201h-201Z M200 800h201v201h-201Z"
                                strokeWidth={0}
                            />
                        </svg>
                        <rect
                            width="100%"
                            height="100%"
                            strokeWidth={0}
                            fill="url(#1f932ae7-37de-4c0a-a8b0-a6e3b4d44b84)"
                        />
                    </svg>
                    <div
                        className="absolute left-1/2 right-0 top-0 -z-10 -ml-24 transform-gpu overflow-hidden blur-3xl lg:ml-24 xl:ml-48"
                        aria-hidden="true"
                    >
                        <div
                            className={classNames(
                                "aspect-[801/1036] w-[50.0625rem] bg-gradient-to-tr opacity-30",
                               "from-[#66027a] to-[#9089fc]"
                            )}
                            style={{
                                clipPath:
                                    "polygon(63.1% 29.5%, 100% 17.1%, 76.6% 3%, 48.4% 0%, 44.6% 4.7%, 54.5% 25.3%, 59.8% 49%, 55.2% 57.8%, 44.4% 57.2%, 27.8% 47.9%, 35.1% 81.5%, 0% 97.7%, 39.2% 100%, 35.2% 81.4%, 97.2% 52.8%, 63.1% 29.5%)",
                            }}
                        />
                    </div>
                    <div className="overflow-hidden">
                        <div className="mx-auto max-w-7xl px-6 pb-32 pt-24 sm:pt-60 lg:px-8 lg:pt-28">
                            <div className="mx-auto max-w-2xl gap-x-14 lg:mx-0 lg:flex lg:max-w-none lg:items-center">
                                <div className="w-full max-w-xl lg:shrink-0 xl:max-w-2xl">
                                    <div>
                                        <nav
                                            className="sm:hidden px-6"
                                            aria-label="Back"
                                        >
                                            {details.page_nav.breadcrumbs
                                                .length > 0 ? (
                                                <a
                                                    href={
                                                        details.page_nav
                                                            .breadcrumbs[
                                                            details.page_nav
                                                                .breadcrumbs
                                                                .length - 1
                                                        ].link.url
                                                    }
                                                    className={classNames(
                                                        "flex items-center text-sm font-medium pt-10 pb-6",
                                                        "text-secondary-dark", "hover:text-secondary"
                                                    )}
                                                >
                                                    <ChevronLeftIcon
                                                        className="-ml-1 mr-1 h-5 w-5 flex-shrink-0 text-secondary-dark"
                                                        aria-hidden="true"
                                                    />
                                                    {
                                                        details.page_nav
                                                            .breadcrumbs[
                                                            details.page_nav
                                                                .breadcrumbs
                                                                .length - 1
                                                        ].title
                                                    }
                                                </a>
                                            ) : (
                                                <></>
                                            )}
                                        </nav>
                                        <nav
                                            className="hidden sm:flex px-1 py-5"
                                            aria-label="Breadcrumb"
                                        >
                                            <ol
                                                role="list"
                                                className="flex items-center space-x-4 pt-12 pb-2"
                                            >
                                                {details.page_nav.breadcrumbs
                                                    .length > 0 ? (
                                                    <li>
                                                        <div className="flex items-center">
                                                            {" "}
                                                            <a
                                                                href="/"
                                                                className={classNames(
                                                                    "text-secondary",
                                                                    "text-sm mr-4 first-line:font-medium"
                                                                )}
                                                            >
                                                                Home
                                                            </a>
                                                            <ChevronRightIcon
                                                                className={classNames(
                                                                    "h-5 w-5 flex-shrink-0",
                                                                    "text-primary-light"
                                                                )}
                                                                aria-hidden="true"
                                                            />
                                                        </div>
                                                    </li>
                                                ) : (
                                                    <></>
                                                )}
                                                {details.page_nav.breadcrumbs
                                                    .length > 0 ? (
                                                    details.page_nav.breadcrumbs.map(
                                                        (item, index) => (
                                                            <li
                                                                key={item.title}
                                                            >
                                                                <div className="flex items-center">
                                                                    {index <=
                                                                    0 ? (
                                                                        <a
                                                                            href={
                                                                                item
                                                                                    .link
                                                                                    .url
                                                                            }
                                                                            className={classNames(
                                                                                "text-secondary-dark", "hover:text-secondary",
                                                                                "text-sm font-medium"
                                                                            )}
                                                                        >
                                                                            {
                                                                                item.title
                                                                            }
                                                                        </a>
                                                                    ) : (
                                                                        <div className="flex items-center">
                                                                            <ChevronRightIcon
                                                                                className={classNames(
                                                                                    "h-5 w-5 flex-shrink-0",
                                                                                    "text-primary-light"
                                                                                )}
                                                                                aria-hidden="true"
                                                                            />
                                                                            <a
                                                                                href={
                                                                                    item
                                                                                        .link
                                                                                        .url
                                                                                }
                                                                                className={classNames(
                                                                                    "ml-4 text-sm font-medium",
                                                                                    "text-secondary-dark", "hover:text-secondary"
                                                                                )}
                                                                            >
                                                                                {
                                                                                    item.title
                                                                                }
                                                                            </a>
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            </li>
                                                        )
                                                    )
                                                ) : (
                                                    <></>
                                                )}
                                                {/* Display Current Page in Breadcrumb */}
                                                <li>
                                                    {" "}
                                                    <div className="flex items-center">
                                                        <ChevronRightIcon
                                                            className={classNames(
                                                                "text-primary-light",
                                                                "h-5 w-5 flex-shrink-0"
                                                            )}
                                                            aria-hidden="true"
                                                        />
                                                        <p
                                                            className={classNames(
                                                                "text-primary-dark",
                                                                "ml-4 text-sm font-medium"
                                                            )}
                                                        >
                                                            {details.title}
                                                        </p>
                                                    </div>
                                                </li>
                                            </ol>
                                        </nav>
                                    </div>
                                    <h1
                                        className={classNames(
                                            "text-4xl font-bold tracking-tight pb-2 sm:text-6xl block text-gray-900  bg-gradient-to-r  bg-clip-text text-transparent sm:px-0 px-6",
                                            "from-primary to-secondary-light"
                                        )}
                                    >
                                        {details.display_title
                                            ? details.display_title
                                            : details.title}
                                    </h1>
                                    {/* {details.intro.map((section) =>
                                        renderIntroBardComponent(section)
                                    )} */}
                                    <RenderBardIntro sections={details.intro} />
                                    {/* {details.has_nav_link_dropdown && <NavLinkDropdown details={details.nav_link_dropdown} />} */}
                                </div>
                                <div className="mt-12 flex justify-end gap-8 sm:-mt-44 sm:justify-start sm:pl-20 lg:mt-0 lg:pl-0">
                                    <div className="ml-auto w-44 flex-none space-y-8 pt-32 sm:ml-0 sm:pt-80 lg:order-last lg:pt-36 xl:order-none xl:pt-80">
                                        <div className="relative">
                                            <img
                                                src={details.hero_images[0] && details.hero_images[0].url}
                                                alt={details.hero_images[0] && details.hero_images[0].alt}
                                                className="aspect-[2/3] w-full rounded-xl bg-gray-900/5 object-cover shadow-lg"
                                            />
                                            <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-gray-900/10" />
                                        </div>
                                    </div>
                                    <div className="mr-auto w-44 flex-none space-y-8 sm:mr-0 sm:pt-52 lg:pt-36">
                                        <div className="relative">
                                            <img
                                                src={details.hero_images[1] && details.hero_images[1].url}
                                                alt={details.hero_images[1] && details.hero_images[1].alt}
                                                className="aspect-[2/3] w-full rounded-xl bg-gray-900/5 object-cover shadow-lg"
                                            />
                                            <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-gray-900/10" />
                                        </div>
                                        <div className="relative">
                                            <img
                                                src={details.hero_images[2] && details.hero_images[2].url}
                                                alt={details.hero_images[2] && details.hero_images[2].alt}
                                                className="aspect-[2/3] w-full rounded-xl bg-gray-900/5 object-cover shadow-lg"
                                            />
                                            <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-gray-900/10" />
                                        </div>
                                    </div>
                                    <div className="w-44 flex-none space-y-8 pt-32 sm:pt-0">
                                        <div className="relative">
                                            <img
                                                src={details.hero_images[3] && details.hero_images[3].url}
                                                alt={details.hero_images[3] && details.hero_images[3].alt}
                                                className="aspect-[2/3] w-full rounded-xl bg-gray-900/5 object-cover shadow-lg"
                                            />
                                            <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-gray-900/10" />
                                        </div>
                                        <div className="relative">
                                            <img
                                                src={details.hero_images[4] && details.hero_images[4].url}
                                                alt={details.hero_images[4] && details.hero_images[4].alt}
                                                className="aspect-[2/3] w-full rounded-xl bg-gray-900/5 object-cover shadow-lg"
                                            />
                                            <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-gray-900/10" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
export function TileSelectionsOnly({ details }) {
    return (
        <div className="isolate overflow-hidden bg-gray-900 h-full">
            <div className="mx-auto max-w-7xl px-6 pb-96 pt-24 text-center sm:pt-32 lg:px-8">
                <div className="mx-auto max-w-4xl">
                    <p className="text-base font-semibold leading-7 text-tertiary">
                    {details.tagline}
                    </p>
                    <p className="text-4xl first-letter:mt-2 font-bold tracking-tight text-white lg:text-5xl">
                        {details.display_title ? details.display_title : details.title}
                    </p>
                </div>
                <div className="relative mt-6 text-white/80">
                    <p className="mx-auto max-w-6xl text-lg leading-8 text-white/80">
                        {htmlToReact.parse(details.intro_simple)}
                    </p>
                    <svg
                        viewBox="0 0 1208 1024"
                        className="absolute -top-10 left-1/2 -z-10 h-[64rem] -translate-x-1/2 [mask-image:radial-gradient(closest-side,white,transparent)] sm:-top-12 md:-top-20 lg:-top-12 xl:top-0"
                    >
                        <ellipse
                            cx={604}
                            cy={512}
                            fill="url(#6d1bd035-0dd1-437e-93fa-59d316231eb0)"
                            rx={604}
                            ry={512}
                        />
                        <defs>
                            <radialGradient id="6d1bd035-0dd1-437e-93fa-59d316231eb0">
                                <stop stopColor="#ffffff" />
                                <stop offset={1} stopColor="#A51890" />
                            </radialGradient>
                        </defs>
                    </svg>
                </div>
            </div>
            <div className="flow-root pb-full sm:pb-32">
                <div className="-mt-80">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        {/* <div className="mx-auto flex flex-wrap"> */}
                        <div className="mx-auto grid max-w-md grid-cols-1 gap-2 lg:max-w-7xl lg:grid-cols-2">
                            {details.tiles.map((tile) => (
                                <article
                                    key={tile.id}
                                    className="relative isolate flex flex-col justify-end overflow-hidden rounded-2xl bg-gray-900 px-8 pb-8 pt-80 sm:pt-48 lg:pt-80 border-4 border-white duration-75 max-h-80 hover:border-secondary-lighter hover:border-4"
                                >
                                    <img
                                        src={tile.image && tile.image.url}
                                        alt={tile.image && tile.image.alt}
                                        className="absolute inset-0 -z-10 h-full w-full object-cover"
                                    />
                                    <div className="absolute inset-0 -z-10 bg-gradient-to-t from-gray-900 via-gray-900/40" />
                                    <div className="absolute inset-0 -z-10 rounded-2xl ring-1 ring-inset ring-gray-900/10" />
                                    <h3 className="mt-3 text-4xl sm:text-5xl font-semibold leading-7 text-white">
                                        <a href={tile.link}>
                                            <span className="absolute inset-0" />
                                            {tile.title}{" "}
                                            {tile.show_arrow ? <span aria-hidden="true">
                                                &rarr;
                                            </span> : <></>}
                                        </a>
                                    </h3>
                                </article>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default function RenderHeading({ page_details }) {
	switch (page_details.hero_banner_type.value) {
		case "with_intro":
			return <HeadingWithIntro details={page_details} />;
		// case "alt_minimal":
		// 	return <HeadingBannerNewsArticle details={page_details} />;
		case "multiple_images":
			return <HeadingWithMultipleImages details={page_details} />;
		case "tile_selections":
			return <HeadingWithTileSelections details={page_details} />;
		case "tile_selections_only":
			return <TileSelectionsOnly details={page_details} />;
		case "centered_simple":
			return <HeadingCenteredSimple details={page_details} />;
		case "none":
			return <></>;
		default:
			return <HeadingDefault details={page_details} />;
	}
}
