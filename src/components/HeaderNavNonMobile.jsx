<nav
			className="tems-center mx-auto hidden justify-between p-6 lg:flex lg:px-16"
			aria-label="Global"
		>
			<div className="flex flex-1">
				<div className="hidden lg:flex lg:gap-x-11">
					{
						primaryNavItems.map((nav) => (
							<a
								key={nav.title}
								href={nav.url}
								className="border-b-2 border-b-white text-lg font-semibold leading-6 text-primary-darkest transition hover:border-b-primary-lighter"
							>
								{nav.title}
							</a>
						))
					}
				</div>
			</div>
			<div className="flex flex-1 justify-end">
				<Popover className="relative flex items-center">
					{
						secondaryNavItems.map((nav) =>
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
										border-r-2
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
						)
					}
					{
						/* <button onClick={() => setSearchState(true)}>
                                <MagnifyingGlassIcon
                                    className="pointer-events-none ml-2 h-5 w-5 text-gray-700"
                                    aria-hidden="true"
                                />
                            </button>
                             <Search
                                searchState={searchState}
                                setSearchState={setSearchState}
                            /> */
					}
				</Popover>
			</div>
		</nav>