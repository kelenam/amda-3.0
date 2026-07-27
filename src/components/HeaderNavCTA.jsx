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
				{
					navCtas.map((cta) =>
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
					)
				}
			</div>
		</nav>