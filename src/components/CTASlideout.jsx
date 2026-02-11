import { Fragment } from "react";
import { Dialog, DialogPanel, DialogTitle, Transition, TransitionChild, } from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";

export default function CTASlideout({ open, setOpen, details }) {
	return (
		<Transition show={open} as={Fragment}>
			<Dialog as="div" className="relative z-10" onClose={setOpen}>
				<div className="fixed inset-0" />

				<div className="fixed inset-0 overflow-hidden">
					<div className="absolute inset-0 overflow-hidden">
						<div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full">
							<TransitionChild
								as={Fragment}
								enter="transform transition ease-in-out duration-300 sm:duration-200"
								enterFrom="-translate-y-full"
								enterTo="translate-y-0"
								leave="transform transition ease-in-out duration-300 sm:duration-200"
								leaveFrom="translate-y-0"
								leaveTo="-translate-y-full"
							>
								<DialogPanel className="pointer-events-auto w-screen">
									{/* <div className="flex w-full min-h-96 sm:h-1/2 h-2/3 flex-col overflow-y-scroll bg-secondary2-dark py-6 shadow-xl"> */}
									<div className="flex w-full h-full flex-col overflow-y-scroll bg-secondary2-dark py-6 shadow-xl">
										<div className="px-4 sm:px-6">
											<div className="flex items-start justify-end">
												<div className="ml-3 flex h-7 items-center">
													<button
														type="button"
														className="relative rounded-md bg-transparent text-white border-2 hover:bg-white hover:text-primary"
														onClick={() => setOpen(false)}
													>
														<span className="absolute -inset-2.5" />
														<span className="sr-only">Close panel</span>
														<XMarkIcon className="h-6 w-6" aria-hidden="true" />
													</button>
												</div>
											</div>
										</div>
										<div className="my-auto">
											<div className="text-center">
												<p className="tagline text-secondary-lightest">
													{details.tagline}
												</p>
												<DialogTitle className="text-3xl sm:text-4xl font-semibold leading-6 text-white">
													{details.title}
												</DialogTitle>
											</div>
											<div className="relative sm:mt-20 mt-8 flex-1 px-4 sm:px-6 flex justify-evenly flex-row mx-auto flex-wrap">
												{details.options &&
													details.options.map((option) => (
														<article
															key={option.title}
															className="relative isolate flex flex-col justify-end overflow-hidden rounded-2xl bg-gray-900 sm:pb-6 pb-10 border-4 border-white duration-75 sm:h-60 h-32 hover:border-tertiary hover:border-4 w-60 mx-1 my-1"
														>
															<a href={option.link}>
																<img
																	src={option.image && option.image.url}
																	alt={option.image && option.image.alt}
																	className="absolute inset-0 -z-10 object-cover h-72"
																/>
																<div className="absolute inset-0 -z-10 bg-linear-to-t from-gray-900 via-gray-900/40" />
																{/* <div className="absolute inset-0 -z-10 rounded-2xl ring-1 ring-inset ring-gray-900/10" /> */}
																<h3 className="text-2xl sm:text-3xl font-semibold text-white text-center min-w-56 ">
																	{option.title}{" "}
																</h3>
															</a>
														</article>
													))}
											</div>
										</div>
									</div>
								</DialogPanel>
							</TransitionChild>
						</div>
					</div>
				</div>
			</Dialog>
		</Transition>
	);
}
