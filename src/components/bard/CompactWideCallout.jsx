export default function CompactWideCallout({ details }) {
	return details.is_dark ? (
		<div className="mt-12 mb-3 mx-auto max-w-6xl flex flex-col items-start gap-x-8 gap-y-6 rounded-3xl p-8 bg-secondary2 sm:gap-y-8 sm:p-10 lg:col-span-2 lg:flex-row lg:items-center">
			<div className="lg:min-w-0 lg:flex-1">
				<h3 className="text-xl font-semibold leading-8 tracking-tight text-secondary-lightest">
					{details.title}
				</h3>
				<p className="mt-1 text-base leading-7 text-gray-100">{details.body}</p>
			</div>
			<a
				href={details.cta_link}
				className="rounded-md px-3.5 py-2 text-sm font-semibold leading-6 text-secondary-lighter ring-1 ring-inset ring-secondary-lighter hover:ring-secondary-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-light"
			>
				{details.cta_title} <span aria-hidden="true">&rarr;</span>
			</a>
		</div>
	) : (
		<div className="mt-12 mb-3 mx-auto max-w-6xl flex flex-col items-start gap-x-8 gap-y-6 rounded-3xl p-8 ring-1 ring-secondary-lighter sm:gap-y-8 sm:p-10 lg:col-span-2 lg:flex-row lg:items-center">
			<div className="lg:min-w-0 lg:flex-1">
				<h3 className="text-xl font-semibold leading-8 tracking-tight text-secondary-light">
					{details.title}
				</h3>
				<p className="mt-1 text-base leading-7 text-gray-600">{details.body}</p>
			</div>
			<a
				href={details.cta_link}
				className="rounded-md px-3.5 py-2 text-sm font-semibold leading-6 text-secondary-light ring-1 ring-inset ring-secondary-lighter hover:ring-secondary-lighter focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-light"
			>
				{details.cta_title} <span aria-hidden="true">&rarr;</span>
			</a>
		</div>
	);
}
