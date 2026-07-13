import { Disclosure } from "@headlessui/react";
import {
	ChevronDownIcon,
	ChevronUpIcon,
} from "@heroicons/react/24/outline";

export default function NavSidebarMobile({sidebar}) {
	return (
		<div className="cms-nav-sidebar mobile">
			<div className="sm:hidden">
				<Disclosure as="div">
					{({ open }) => (
						<>
							<dt className="flex">
								<Disclosure.Button className="flex w-full items-start justify-between text-left text-gray bg-fuchsia-900 mt-4 p-6 ">
									<p className="font-bold text-md text-white">
										In This Section
									</p>
									<span className="ml-6 flex h-7 items-center text-white">
										{open ? (
											<ChevronUpIcon className="h-6 w-6" aria-hidden="true" />
										) : (
											<ChevronDownIcon className="h-6 w-6" aria-hidden="true" />
										)}
									</span>
								</Disclosure.Button>
							</dt>
							<Disclosure.Panel as="dd">
								<div className="w-full p-4 text-md font-bold leading-6 text-gray-300 divide-y shadow-lg ring-1 ring-gray-900/5 shrink">
									{sidebar.map((item) => (
										<Disclosure key={item.id} as="div">
											{({ open }) => (
												<>
													<dt className="flex">
														<Disclosure.Button className="flex w-full items-start justify-between text-left text-primary">
															<a
																key={item.id}
																href={item.link}
																className="block p-2 py-4 hover:text-primary-lighter "
															>
																{item.title}
															</a>
															{item.subpages.length > 0 ? (
																<span className="ml-6 flex h-7 items-center pt-4">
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
														<p className="text-base leading-6 text-gray-300">
															{item.subpages.length > 0 ? (
																item.subpages.map((subpage) => (
																	<div
																		key={subpage.id}
																		className="relative px-4 mb-2"
																	>
																		<a
																			href={subpage.link}
																			className="text-sm text-gray-900  hover:text-secondary-dark"
																		>
																			{subpage.title}
																			<span className="absolute inset-0" />
																		</a>
																	</div>
																))
															) : (
																<></>
															)}
														</p>
													</Disclosure.Panel>
												</>
											)}
										</Disclosure>
									))}
								</div>
							</Disclosure.Panel>
						</>
					)}
				</Disclosure>
			</div>
		</div>
	);
}
