import { Disclosure } from "@headlessui/react";
import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/24/outline";

export default function NavSidebar({sidebar}) {
	return (
		<div className="cms-nav-sidebar sm:pt-8 pt-4">
			<div className="hidden sm:flex">
				<div className="w-80 px-4 py-2 mb-4 text-md font-bold leading-6 text-gray-300 divide-y shadow-lg ring-1 ring-gray-900/5 shrink">
					{sidebar.map((item) => (
						<Disclosure as="div" key={item.id}>
							{({ open }) => (
								<>
									<dt className="flex">
										<Disclosure.Button className="flex w-full items-start justify-between text-left text-primary">
											{item.link && item.link.includes("http") ? (
												<a
													href={item.link}
													className="block p-2 py-4 hover:text-primary-light "
												>
													{item.title}
												</a>
											) : (
												<a
													href={item.link}
													className="block p-2 py-4 hover:text-primary-lighter "
												>
													{item.title}
												</a>
											)}
											{item.subpages.length > 0 ? (
												<span
													className="ml-6 flex h-7 items-center pt-6 text-gray-400"
													key={item.id}
												>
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
											) : (
												<></>
											)}
										</Disclosure.Button>
									</dt>
									<Disclosure.Panel as="dd" className="pr-12">
										<div className="text-base leading-7 text-gray-300">
											{item.subpages.length > 0 ? (
												item.subpages.map((subpage) => (
													<div
														key={subpage.title}
														className="relative px-4 mb-1"
													>
														{subpage.link && subpage.link.includes("http") ? (
															<a
																href={subpage.link}
																className="font-medium text-primary-dark  hover:text-secondary-dark"
															>
																{subpage.title}
															</a>
														) : (
															<a
																href={subpage.link}
																className="font-medium text-primary-dark  hover:text-secondary-dark"
															>
																{subpage.title}
																<span className="absolute inset-0" />
															</a>
														)}
													</div>
												))
											) : (
												<></>
											)}
										</div>
									</Disclosure.Panel>
								</>
							)}
						</Disclosure>
					))}
				</div>
			</div>
		</div>
	);
}
