import classNames from "../utilities/classNames";
import { Dialog, Disclosure, Popover, Transition } from "@headlessui/react";
import {
	Bars3Icon,
	ChevronDownIcon,
	ChevronUpIcon,
	MagnifyingGlassIcon,
	XMarkIcon,
} from "@heroicons/react/24/outline";
import { Fragment, useState, useEffect } from "react";
// import Search from '@/Components/Search/Search';

import CTASlideout from "./CTASlideout";

export default function HeaderNav() {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
	const [rfiMenuOpen, setRfiMenuOpen] = useState(false);
	const [auditionMenuOpen, setAuditionMenuOpen] = useState(false);
	const [applyMenuOpen, setApplyMenuOpen] = useState(false);
	const [searchState, setSearchState] = useState(false);
	const navCtas = [
		{
			title: "Request Information",
			className:
				"rounded-md bg-primary-lightest px-6 py-2.5 font-semibold text-primary shadow-sm hover:bg-tertiary-lighter",
			id: "rfi_cta",
			url: "/rfi",
			open: rfiMenuOpen,
			setOpen: setRfiMenuOpen,
			onClick: () => setRfiMenuOpen(true),
			slideout: {
				id: "rfi_slideout",
				title: "Please Select Your Program of Interest",
				tagline: "Request For Information",
				options: [
					{
						title: "Undergraduate",
						link: "https://explore.amda.edu/register/?id=13ffe372-c6e6-4bab-b6eb-1d1bb6aa63f9",
						image: {
							url: "https://amda-main.s3.amazonaws.com/images/bfa.jpg",
							alt: "alt text",
						},
					},
					{
						title: "Graduate",
						link: "https://explore.amda.edu/register/?id=3a1b8f05-ba40-4255-9ded-e90e8f8fac06",
						image: {
							url: "https://amda-main.s3.amazonaws.com/images/grad.jpg",
							alt: "alt text",
						},
					},
					{
						title: "High School",
						link: "https://explore.amda.edu/register/?id=18778a13-2da9-4448-b8ac-a665f7624408",
						image: {
							url: "https://amda-main.s3.amazonaws.com/images/hs.jpg",
							alt: "alt text",
						},
					},
					{
						title: "Gap",
						link: "https://explore.amda.edu/register/?id=8c388a69-81dc-424d-a8ca-d7b72f97180e",
						image: {
							url: "https://amda-main.s3.amazonaws.com/images/hs-pop.jpg",
							alt: "alt text",
						},
					},
				],
			},
		},
		{
			title: "Schedule An Audition",
			className:
				"rounded-md bg-primary-lightest px-6 py-2.5 font-semibold text-primary shadow-sm hover:bg-tertiary-lighter",
			id: "audition_cta",
			url: "/admissions-aid/undergraduate/audition",
			open: auditionMenuOpen,
			setOpen: setAuditionMenuOpen,
			onClick: () => setAuditionMenuOpen(true),
			slideout: false,
		},
		{
			title: "Apply Now",
			className:
				"rounded-md border border-transparent bg-primary px-9 py-2.5 font-semibold text-white shadow-sm hover:bg-primary-light px-14",
			id: "apply_cta",
			url: "/apply",
			open: applyMenuOpen,
			setOpen: setApplyMenuOpen,
			onClick: () => setApplyMenuOpen(true),
			slideout: {
				id: "apply_slideout",
				title: "Please Select Your Program of Interest",
				tagline: "AMDA Application",
				options: [
					{
						title: "Undergraduate",
						link: "https://explore.amda.edu/portal/apply-ug",
						image: {
							url: "https://amda-main.s3.amazonaws.com/images/bfa.jpg",
							alt: "alt text",
						},
					},
					{
						title: "Graduate",
						link: "https://explore.amda.edu/portal/apply-gr",
						image: {
							url: "https://amda-main.s3.amazonaws.com/images/grad.jpg",
							alt: "alt text",
						},
					},
					{
						title: "High School",
						link: "https://explore.amda.edu/portal/apply-hsc",
						image: {
							url: "https://amda-main.s3.amazonaws.com/images/hs.jpg",
							alt: "alt text",
						},
					},
					{
						title: "Gap",
						link: "https://explore.amda.edu/portal/apply-gap",
						image: {
							url: "https://amda-main.s3.amazonaws.com/images/hs-pop.jpg",
							alt: "alt text",
						},
					},
				],
			},
		},
	];

	const primaryNavItems = [
		{ title: "About", url: "/about" },
		{ title: "Programs", url: "/programs" },
		{ title: "Academics", url: "/academics" },
		{ title: "Admissions & Aid", url: "/admissions-aid" },
		{ title: "Student Life", url: "/student-life" },
	];
	const secondaryNavItems = [
		{ title: "GIVING", url: "/giving", children: [] },
		{ title: "NEWS", url: "/news", children: [] },
		{ title: "CALENDAR", url: "/calendar", children: [] },
		{ title: "EVENTS", url: "/events", children: [] },
		{
			title: "INFO FOR",
			url: "",
			children: [
				{ title: "Admitted Students", url: "/admitted-students" },
				{
					title: "International Students",
					url: "/international-students",
				},
				{ title: "Current Students", url: "/current-students" },
				{ title: "Parents & Guardians", url: "/parents-guardians" },
				{ title: "Alumni", url: "/alumni" },
				// { title: "Counselors", url: "/counselors" },
			],
		},
	];
	const [announcement, setAnnouncement] = useState();
	// useEffect(() => {
	//     useFetch(
	//         `/collections/announcement_banners/entries?fields=title,content,cta_link,cta_title&filter[published]=true`,
	//         setAnnouncement,
	//     );
	// }, []);
	return (
		<>
			<header className="overflow-x-hidden border-b border-gray-200 bg-white">
				{/* CTA Nav */}
				<nav
					className="flex items-center justify-between p-5 lg:px-16"
					aria-label="Global"
				>
					<div className="flex lg:flex-1">
						<a href="/" className="flex">
							<span className="sr-only">AMDA</span>
							<img
								className="h-10 w-auto sm:h-14"
								src="https://amda-main.s3.amazonaws.com/assets/amda_wordmark.svg"
								alt="AMDA wordmark Logo"
							/>
						</a>
					</div>
					<div className="flex lg:hidden">
						<button
							type="button"
							className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700 hover:bg-transparent"
							onClick={() => setMobileMenuOpen(true)}
						>
							<span className="sr-only">Open main menu</span>
							<Bars3Icon className="h-6 w-6" aria-hidden="true" />
						</button>
					</div>
					<div className="hidden lg:flex lg:gap-x-12">
						{navCtas.map((cta) =>
							cta.slideout ? (
								<div key={cta.url}>
									<button
										key={cta.url}
										id={cta.id}
										onClick={cta.onClick}
										className={classNames(cta.className)}
									>
										{cta.title}
									</button>
									<CTASlideout
										open={cta.open}
										setOpen={cta.setOpen}
										details={cta.slideout}
									/>
								</div>
							) : (
								<a
									key={cta.url}
									id={cta.id}
									href={cta.url}
									className={classNames(cta.className)}
								>
									{cta.title}
								</a>
							),
						)}
					</div>
				</nav>
				{/* Mobile Nav */}
				<Dialog
					as="div"
					className="lg:hidden"
					open={mobileMenuOpen}
					onClose={setMobileMenuOpen}
				>
					<div className="fixed inset-0 z-10" />
					<Dialog.Panel className="fixed inset-y-0 right-0 z-10 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
						<div className="flex items-center justify-between">
							<a href="/" className="flex">
								<img
									className="h-8 w-auto sm:h-10"
									src="https://amda-main.s3.amazonaws.com/assets/amda_wordmark.svg"
									alt="AMDA wordmark Logo"
								/>
							</a>
							<div className="flex">
								{/* <div className="mx-4 rounded-lg border border-gray-300 p-1.5">
                                    <button
                                        onClick={() => setSearchState(true)}
                                        className="flex w-1/2 flex-row"
                                    >
                                        <div className="flex">
                                            <MagnifyingGlassIcon
                                                aria-hidden="true"
                                                className="pointer-events-none col-start-1 size-5 self-center text-gray-400"
                                            />
                                        </div>
                                    </button>
                                </div>
                                <Search
                                    searchState={searchState}
                                    setSearchState={setSearchState}
                                /> */}
								<button
									type="button"
									className="-m-2.5 rounded-md p-2.5 text-gray-700 hover:bg-transparent"
									onClick={() => setMobileMenuOpen(false)}
								>
									<span className="sr-only">Close menu</span>
									<XMarkIcon className="h-6 w-6" aria-hidden="true" />
								</button>
							</div>
						</div>
						<div className="mt-6 flow-root">
							<div className="-my-6 divide-y divide-gray-500/10">
								<div className="flex flex-col-reverse py-6">
									{navCtas.map((cta) =>
										cta.slideout ? (
											<div key={cta.url}>
												<button
													key={cta.url}
													id={cta.id}
													onClick={cta.onClick}
													className={classNames(
														cta.className,
														"mx-auto my-1 w-full hover:cursor-pointer",
													)}
												>
													{cta.title}
												</button>
												<CTASlideout
													open={cta.open}
													setOpen={cta.setOpen}
													details={cta.slideout}
												/>
											</div>
										) : (
											<a
												key={cta.url}
												id={cta.id}
												href={cta.url}
												className={classNames(
													cta.className,
													"mx-auto my-1 w-full text-center hover:cursor-pointer",
												)}
											>
												{cta.title}
											</a>
										),
									)}
								</div>
								<div className="space-y-2 py-6">
									{primaryNavItems.map((item) => (
										<a
											key={item.title}
											href={item.url}
											className="-mx-3 block rounded-lg px-3 py-2 text-xl font-semibold leading-6 text-primary-darkest hover:bg-gray-50"
										>
											{item.title}
										</a>
									))}
								</div>
								<div className="space-y-2 py-6">
									{secondaryNavItems.map((item) =>
										item.children.length <= 0 ? (
											<a
												key={item.title}
												href={item.url}
												className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-primary-darkest hover:bg-gray-50"
											>
												{item.title}
											</a>
										) : (
											<div key="sub-menu">
												<Disclosure as="div">
													{({ open }) => (
														<>
															<dt>
																<Disclosure.Button className="text-gray flex w-full items-start justify-between text-left">
																	<span className="-mx-3 block rounded-lg px-3 text-base font-semibold leading-7 text-primary-darkest hover:bg-gray-50">
																		{item.title}
																	</span>
																	<span className="ml-6 flex h-7 items-center">
																		{open ? (
																			<ChevronUpIcon
																				className="h-6 w-6"
																				aria-hidden="true"
																			/>
																		) : (
																			<ChevronDownIcon
																				className="h-6 w-6"
																				aria-hidden="true"
																			/>
																		)}
																	</span>
																</Disclosure.Button>
															</dt>
															<Disclosure.Panel as="dd" className="mt-2 pr-12">
																<p className="text-base leading-7 text-gray-300">
																	{item.children.map((subnav) => (
																		<div
																			key={subnav.title}
																			className="relative rounded-sm p-1 px-2 hover:bg-gray-50"
																		>
																			<a
																				href={subnav.url}
																				className="font-semibold text-gray-900"
																			>
																				{subnav.title}
																				<span className="absolute inset-0" />
																			</a>
																		</div>
																	))}
																</p>
															</Disclosure.Panel>
														</>
													)}
												</Disclosure>
											</div>
										),
									)}
								</div>
							</div>
						</div>
					</Dialog.Panel>
				</Dialog>
			</header>
			{/* Non-Mobile Nav */}
			<header className="border-b-2 border-b-slate-100 bg-white">
				<nav
					className="tems-center mx-auto hidden justify-between p-6 lg:flex lg:px-16"
					aria-label="Global"
				>
					<div className="flex flex-1">
						<div className="hidden lg:flex lg:gap-x-11">
							{primaryNavItems.map((nav) => (
								<a
									key={nav.title}
									href={nav.url}
									className="border-b-2 border-b-white text-lg font-semibold leading-6 text-primary-darkest transition hover:border-b-primary-lighter"
								>
									{nav.title}
								</a>
							))}
						</div>
					</div>
					<div className="flex flex-1 justify-end">
						<Popover className="relative flex items-center">
							{secondaryNavItems.map((nav) =>
								nav.children.length <= 0 ? (
									<a
										key={nav.url}
										href={nav.url}
										className="px-3 text-xs font-semibold leading-6 text-gray-900"
									>
										{nav.title}
									</a>
								) : (
									<span key="info">
										<Popover.Button
											key={nav.title}
											className="inline-flex items-center gap-x-1 px-3 text-xs font-semibold leading-6 text-gray-900 shadow-none hover:bg-transparent"
											// border-r-2
										>
											<span>{nav.title}</span>
											<ChevronDownIcon className="h-5 w-5" aria-hidden="true" />
										</Popover.Button>
										<Transition
											as={Fragment}
											enter="transition ease-out duration-200"
											enterFrom="opacity-0 translate-y-1"
											enterTo="opacity-100 translate-y-0"
											leave="transition ease-in duration-150"
											leaveFrom="opacity-100 translate-y-0"
											leaveTo="opacity-0 translate-y-1"
										>
											<Popover.Panel className="absolute left-1/2 z-10 mt-5 flex w-screen max-w-max -translate-x-4 px-4">
												<div className="w-1/2 max-w-sm flex-auto rounded-sm bg-white p-4 text-sm leading-6 shadow-lg ring-1 ring-gray-900/5">
													{nav.children.map((subnav) => (
														<div
															key={subnav.title}
															className="relative rounded-sm p-1 px-2 hover:bg-gray-50"
														>
															<a
																href={subnav.url}
																className="font-semibold text-gray-900"
															>
																{subnav.title}
																<span className="absolute inset-0" />
															</a>
														</div>
													))}
												</div>
											</Popover.Panel>
										</Transition>
									</span>
								),
							)}
							{/* <button onClick={() => setSearchState(true)}>
                                <MagnifyingGlassIcon
                                    className="pointer-events-none ml-2 h-5 w-5 text-gray-700"
                                    aria-hidden="true"
                                />
                            </button>
                             <Search
                                searchState={searchState}
                                setSearchState={setSearchState}
                            /> */}
						</Popover>
					</div>
				</nav>
				{/* {announcement && announcement.length > 0 ? <AnnouncementBanner announcement={announcement[0]}/> : <></>} */}
			</header>
		</>
	);
}
