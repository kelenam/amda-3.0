import HtmlToReact from "html-to-react";

const htmlToReact = new HtmlToReact.Parser();

export default function TestimonialsGrid({ details }) {
	return (
		<div className="bg-white py-14">
			<div className="mx-auto max-w-6xl px-6 lg:px-8">
				<div className="mx-auto max-w-xl text-center">
					<p className="tagline">{details.tagline}</p>
					<h2
						id={
							details.title
								? details.title.replace(/\s+/g, "-").toLowerCase()
								: ""
						}
						className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
					>
						{details.title}
					</h2>
				</div>
				<div className="mx-auto mt-9 flow-root max-w-2xl sm:mt-12 lg:mx-0 lg:max-w-none">
					<div className="-mt-8 sm:-mx-4 sm:columns-2 sm:text-[0] lg:columns-3">
						{details.testimonials.map((testimonial) => (
							<div
								key={testimonial.id}
								className="pt-8 sm:inline-block sm:w-full sm:px-4"
							>
								<figure className="rounded-2xl bg-slate-50 p-6 text-sm font-medium leading-5 drop-shadow-lg">
									<blockquote className="text-gray-800">
										{ htmlToReact.parse(testimonial.quote)}
									</blockquote>
									{testimonial.author && (
										<figcaption className="mt-6 flex items-center gap-x-4">
											{testimonial.author_image ? (
												testimonial.author_image.url && (
													<img
														className="h-10 w-10 rounded-full bg-gray-50"
														src={testimonial.author_image.url}
														alt=""
													/>
												)
											) : (
												<svg
													xmlns="http://www.w3.org/2000/svg"
													fill="none"
													viewBox="0 0 24 24"
													stroke-width="1.5"
													stroke="currentColor"
													className="w-12 h-12 text-primary"
												>
													<path
														stroke-linecap="round"
														stroke-linejoin="round"
														d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
													/>
												</svg>
											)}
											<div>
												<div className="font-semibold text-secondary2-dark">
													{testimonial.author}
												</div>
												{testimonial.author_handle && (
													<div className="text-gray-600">{`@${testimonial.author_handle}`}</div>
												)}
											</div>
										</figcaption>
									)}
								</figure>
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}
