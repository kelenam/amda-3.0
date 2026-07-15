import {
	Disclosure,
	DisclosureButton,
	DisclosurePanel,
} from "@headlessui/react";
import { PlusIcon, MinusIcon, ChevronUpIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
import HtmlToReact from "html-to-react";

const htmlToReact = new HtmlToReact.Parser();

export default function FullWidthAccordionListSection({ details }) {
	return (
		<div className="bg-white mx-auto max-w-7xl px-6 lg:px-8">
			<section
				aria-labelledby="features-heading"
				className="mx-auto max-w-6xl pt-14 pb-12 sm:px-2 lg:px-8"
			>
				<div className="mx-auto max-w-2xl px-4 lg:max-w-none lg:px-0">
					<div className="max-w-3xl">
						<p className="text-base font-semibold leading-7 bg-gradient-to-r to-secondary-lighter from-primary-light bg-clip-text text-transparent">
							{details.tagline && details.tagline}
						</p>
						<h2
							id={
								details.title
									? details.title.replace(/\s+/g, "-").toLowerCase()
									: ""
							}
							className="text-3xl font-bold tracking-tight text-hsc:primary sm:text-4xl"
						>
							{details.title}
						</h2>
						<p className="mt-4 text-gray-500">
							{details.description && htmlToReact.parse(details.description)}
						</p>
					</div>
					{details.style_type.key === "light" && (
						<dl className="mt-6 space-y-6 divide-y divide-gray-900/10">
							{details.accordions && details.accordions.length > 0 ? (
								details.accordions.map((accordion, index) => (
									<Disclosure as="div" key={accordion.title} className="pt-6">
										{({ open }) => (
											<>
												<dt>
													<DisclosureButton className="flex w-full items-start justify-between text-left text-gray-900">
														<span className="text-base font-semibold leading-7">
															{accordion.title}
														</span>
														<span className="ml-6 flex h-7 items-center">
															{open ? (
																<MinusIcon
																	className="h-6 w-6"
																	aria-hidden="true"
																/>
															) : (
																<PlusIcon
																	className="h-6 w-6"
																	aria-hidden="true"
																/>
															)}
														</span>
													</DisclosureButton>
												</dt>
												<DisclosurePanel as="dd" className="mt-2 pr-12">
													<div className="">
														{accordion.content.map((section) =>
															DelegateComponent(section)
														)}
													</div>
												</DisclosurePanel>
											</>
										)}
									</Disclosure>
								))
							) : (
								<>Coming Soon!</>
							)}
						</dl>
					)}
					{details.style_type.key === "dark" && (
						<dl className="mt-6 space-y-6 divide-y">
							{details.accordions && details.accordions.length > 0 ? (
								details.accordions.map((accordion, index) => (
									<Disclosure
										key={details.id}
										as="div"
										className="max-w-6xl mx-auto px-6 lg:px-8 z-10"
									>
										{({ open }) => (
											<dl>
												<dt className="flex">
													<DisclosureButton className="flex w-full items-start justify-between text-left text-gray bg-primary mt-1.5 px-6 py-4">
														<p className="font-bold text-md text-white">
															{accordion.title}
														</p>
														<span className="ml-6 flex h-7 items-center text-white">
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
													</DisclosureButton>
												</dt>
												<DisclosurePanel as="dd" className="accordion">
													{accordion.body.map((section) =>
														DelegateComponent(section)
													)}
												</DisclosurePanel>
											</dl>
										)}
									</Disclosure>
								))
							) : (
								<>Coming Soon!</>
							)}
						</dl>
					)}
					{details.style_type.key === "compact" && (
						<dl className="mt-2 space-y-0 divide-y divide-gray-900/10">
							{details.accordions && details.accordions.length > 0 ? (
								details.accordions.map((accordion, index) => (
									<Disclosure as="div" key={accordion.title} className="pt-2">
										{({ open }) => (
											<>
												<dt>
													<DisclosureButton className="flex w-full items-start justify-between text-left text-gray-900">
														<span className="text-lg font-semibold leading-7">
															{accordion.title}
														</span>
														<span className="ml-6 flex h-7 items-center">
															{open ? (
																<MinusIcon
																	className="h-6 w-6"
																	aria-hidden="true"
																/>
															) : (
																<PlusIcon
																	className="h-6 w-6"
																	aria-hidden="true"
																/>
															)}
														</span>
													</DisclosureButton>
												</dt>
												<DisclosurePanel as="dd" className="mt-2 pr-12">
													<div className="">
														{accordion.content.map((section) =>
															DelegateComponent(section)
														)}
													</div>
												</DisclosurePanel>
											</>
										)}
									</Disclosure>
								))
							) : (
								<>Coming Soon!</>
							)}
						</dl>
					)}
				</div>
			</section>
		</div>
	);
}
