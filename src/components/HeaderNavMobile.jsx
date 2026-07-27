<Dialog
			as="div"
			className="lg:hidden"
			open={mobileMenuOpen}
			onClose={setMobileMenuOpen}
		>
			<div className="fixed inset-0 z-10"></div>
			<Dialog.Panel
				className="fixed inset-y-0 right-0 z-10 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10"
			>
				<div className="flex items-center justify-between">
					<a href="/" className="flex">
						<img
							className="h-8 w-auto sm:h-10"
							src="https://amda-main.s3.amazonaws.com/assets/amda_wordmark.svg"
							alt="AMDA wordmark Logo"
						/>
					</a>
					<div className="flex">
						{
							/* <div className="mx-4 rounded-lg border border-gray-300 p-1.5">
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
                                /> */
						}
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
							{
								navCtas.map((cta) =>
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
								)
							}
						</div>
						<div className="space-y-2 py-6">
							{
								primaryNavItems.map((item) => (
									<a
										key={item.title}
										href={item.url}
										className="-mx-3 block rounded-lg px-3 py-2 text-xl font-semibold leading-6 text-primary-darkest hover:bg-gray-50"
									>
										{item.title}
									</a>
								))
							}
						</div>
						<div className="space-y-2 py-6">
							{
								secondaryNavItems.map((item) =>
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
								)
							}
						</div>
					</div>
				</div>
			</Dialog.Panel>
		</Dialog>