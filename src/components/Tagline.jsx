export default function Tagline({ details }) {
	return (
		<h2
			className={classNames(
				"sm:pt-8 pt-4 tracking-tight block bg-linear-to-r from-primary-light to-tertiary-dark bg-clip-text text-transparent text-3xl sm:text-4xl font-light italic max-w-6xl",
			)}
		>
			{details.tagline}
		</h2>
	);
}
