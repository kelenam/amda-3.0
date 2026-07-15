import StandardLayout from "../layouts/StandardLayout";
import emptySeats from "/public/storage/empty-seats.jpg";

export default function ErrorPage({ status }) {
	const error = {
		503: {
			status: "503",
			title: "Service Unavailable",
			description:
				"Sorry, we are doing some maintenance. Please check back soon.",
			image: {
				url: `${emptySeats}`,
				alt: "Stage view of a with the aisle down the middle and all empty seats on both sides.",
			},
		},
		504: {
			status: "504",
			title: "Service Unavailable",
			description:
				"Sorry, we are doing some maintenance. Please check back soon.",
			image: {
				url: `${emptySeats}`,
				alt: "Stage view of a with the aisle down the middle and all empty seats on both sides.",
			},
		},
		500: {
			status: "500",
			title: "Server Error",
			description: "Whoops, something went wrong on our servers.",
			image: {
				url: `${emptySeats}`,
				alt: "Stage view of a with the aisle down the middle and all empty seats on both sides.",
			},
		},
		404: {
			status: "404",
			title: "Page Not Found",
			description: "Sorry, the page you are looking for could not be found.",
			image: {
				url: `${emptySeats}`,
				alt: "Stage view of a with the aisle down the middle and all empty seats on both sides.",
			},
		},
		403: {
			status: "403",
			title: "Forbidden",
			description: "Sorry, you are forbidden from accessing this page.",
			image: {
				url: `${emptySeats}`,
				alt: "Stage view of a with the aisle down the middle and all empty seats on both sides.",
			},
		},
	}[status];

	return (
		<StandardLayout title={error.status + " - " + error.title}>
			<main className="relative isolate min-h-full min-w-full h-screen bg-black">
				<img
					src={error.image.url}
					alt={error.image.alt}
					className="absolute inset-0 -z-10 h-full w-full object-cover object-top "
				/>
				<div className="mx-auto max-w-7xl px-6 py-48 text-center sm:py-72 lg:px-8">
					<p className="text-xl font-semibold leading-8 text-white">
						{error.status}
					</p>
					<h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
						{error.title}
					</h1>
					<p className="mt-4 text-base text-white/70 sm:mt-6">
						{error.description}
					</p>
					<div className="mt-10 flex justify-center">
						<a href="/" className="text-sm font-semibold leading-7 text-white">
							<span aria-hidden="true">&larr;</span> Back to home
						</a>
					</div>
				</div>
			</main>
		</StandardLayout>
	);
}
