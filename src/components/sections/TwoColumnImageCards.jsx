const schema = {
	tiles: [
		{
			title: "",
			id: 1,
			image: {
				url: "",
				alt: "",
			},
			link: "#",
			show_arrow: false,
		},
		{
			title: "",
			id: 2,
			image: {
				url: "",
				alt: "",
			},
			link: "#",
			show_arrow: false,
		},
	],
};
export default function TwoColumnImageCards({ data = schema }) {
	return (
		<div className="mx-auto grid max-w-md grid-cols-1 gap-2 lg:max-w-5xl lg:grid-cols-2 py-3 ">
			{data.tiles.map((tile) => (
				<article
					key={tile.id}
					className="relative isolate flex flex-col justify-end overflow-hidden rounded-2xl bg-gray-900 px-8 pb-8 pt-80 sm:pt-48 lg:pt-80 border-4 border-white duration-75 max-h-80 hover:border-tertiary hover:border-4"
				>
					{tile.image && (
						<img
							src={tile.image.url && tile.image.url}
							alt={tile.image.alt && tile.image.alt}
							className="absolute inset-0 -z-10 h-full w-full object-cover"
						/>
					)}
					<div className="absolute inset-0 -z-10 bg-linear-to-t from-gray-900 via-gray-900/40" />
					<div className="absolute inset-0 -z-10 rounded-2xl ring-1 ring-inset ring-gray-900/10" />
					<h3 className="mt-3 text-4xl sm:text-5xl font-semibold leading-7 text-white">
						<a href={tile.link}>
							<span className="absolute inset-0" />
							{tile.title}{" "}
							{tile.show_arrow ? <span aria-hidden="true">&rarr;</span> : <></>}
						</a>
					</h3>
				</article>
			))}
		</div>
	);
}