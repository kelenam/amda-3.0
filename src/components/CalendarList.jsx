import classNames from "../lib/classNames";

export default function CalendarList(list) {
	return (
		<ul date="list" class="divide-y divide-gray-100">
			{list.map(
				(item) =>
					item.date_start > today && (
						<li key={item.id} class="flex justify-between gap-x-6 py-2">
							<div class="flex min-w-0 gap-x-4">
								<div class="flex h-14 w-14 flex-col items-center rounded-lg border text-sm">
									<p class="w-full rounded-t-lg bg-secondary3-lightest pt-1 text-center">
										{dateFormatter(item.date_start).split(" ")[0]}
									</p>
									<p class="px-2 py-1">
										{dateFormatter(item.date_start).split(" ")[1]}
									</p>
								</div>
								<div class="min-w-0 flex-auto">
									<div class="mt-2 flex-wrap font-semibold leading-6 text-gray-900">
										{item.title} <br class="flex sm:hidden" />
										{item.campuses.map((campus) => (
											<span
												class={classNames(
													"ml-1 rounded-full px-3 py-1 text-sm leading-6",
													setTagColor(campus.slug),
												)}
											>
												{campus.title}
											</span>
										))}
									</div>
									<p class="mt-1 truncate text-sm leading-5 text-gray-500">
										{`${dateFormatter(item.date_start, true)} ${
											item.date_end ? " - " : ""
										} ${
											item.date_end ? dateFormatter(item.date_end, true) : ""
										}`}
									</p>
								</div>
							</div>
							<div class="shrink-0 sm:flex sm:flex-col sm:items-end">
								<p class="text mt-1 italic text-secondary2">
									{item.term_semester && (
										<time dateTime={item.term_semester}>
											{item.term_semester.title}{" "}
										</time>
									)}
									{item.year && (
										<time dateTime={item.year}>{item.year.title}</time>
									)}
								</p>
								<p>
									{item.calendar_tags.map((tag) => (
										<span
											class="text-sm font-light text-secondary"
											key={tag.id}
										>
											{`#${tag.title} `}
										</span>
									))}
								</p>
							</div>
						</li>
					),
			)}
		</ul>
	);
}
