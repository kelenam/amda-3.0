
export default function CenteredStatementWithAccentBG({ details }) {
	return (
		<div className="relative isolate px-6 py-12 sm:py-24 lg:px-8 bg-[url('https://amda-main.s3.amazonaws.com/assets/bg-accent-blob.png')] bg-cover">
			{/* <BackgroundColoredBlobsAccent /> */}
			<div className="mx-auto max-w-4xl text-center">
				<div>
					<p className="font-semibold bg-gradient-to-r from-secondary-lighter to-primary bg-clip-text text-transparent">
						{details.tagline}
					</p>
					<h2
						id={
							details.title
								? details.title.replace(/\s+/g, "-").toLowerCase()
								: ""
						}
						className="mt-2 text-3xl font-bold tracking-tight text-gfay-900 sm:text-4xl"
					>
						{details.title}
					</h2>
					<p className="mt-6 text-lg leading-8 text-gray-600">
						{details.description}
					</p>
				</div>
				{details.cta_title &&
				<div className="mt-4">
					<a
						href={details.cta_link}
						className="font-semibold leading-6 text-primary"
					>
						{details.cta_title} <span aria-hidden="true">→</span>
					</a>
				</div>}
			</div>
		</div>
	);
}
