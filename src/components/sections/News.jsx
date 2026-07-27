import FilterBar from "../FilterBar";
import dateFormatter from "../../lib/dateFormatter";
import flattenObj from "../../lib/flattenObject";
import { useEffect, useState } from "react";

export default function News({ news, filters }) {
	const [selectedTags, setSelectedTags] = useState([]);
	const [inputState, setInputState] = useState([]);
	const filterSections = filters && [
		{
			id: "article_tags",
			title: "Article Tags",
			filters: filters.article_tags,
		},
	];
	const filteredArticles = news.filter(
		(article) =>
			selectedTags.length === 0 ||
			selectedTags.every((tag) =>
				Object.values(flattenObj(article.article_tags)).includes(tag),
			),
	);
	const handleTagToggle = (tag) => {
		setSelectedTags((prevTags) =>
			prevTags.includes(tag)
				? prevTags.filter((t) => t !== tag)
				: [...prevTags, tag],
		);
		document.getElementById(`filter-${tag}`).defaultChecked =
			!document.getElementById(`filter-${tag}`).defaultChecked;

		setInputState((prevInputs) =>
			prevInputs.includes(`filter-${tag}`)
				? prevInputs.filter((input) => input !== `filter-${tag}`)
				: [...prevInputs, `filter-${tag}`],
		);
	};

	return (
		<div className="relative isolate bg-white pb-16 lg:pb-20">
			<div className="relative mx-auto max-w-7xl">
				{filters && (
					<FilterBar
						sections={filterSections}
						inputState={inputState}
						handleTagToggle={handleTagToggle}
					/>
				)}
				{filteredArticles ? (
					filteredArticles.length > 0 ? (
						<div className="mx-auto mt-12 grid max-w-2xl gap-5 md:grid-cols-2 lg:max-w-none lg:grid-cols-4">
							{filteredArticles.map((article) => (
								<div className="mx-8 flex flex-col overflow-hidden shadow-lg hover:shadow-xl sm:mx-0">
									<a key={article.id} href={article.url ? article.url : "#"}>
										<div className="group shrink-0">
											<img
												className="h-44 w-full object-cover"
												src={
													article.banner_image.image
														? article.banner_image.image.url
														: "https://amda-main.s3.amazonaws.com/images/news/default.svg"
												}
												alt={article.alt ?? "AMDA logo.svg"}
											/>
										</div>
										<div className="flex flex-1 flex-col justify-between bg-white p-4">
											<div className="group mx-2 flex-1">
												<div className="mt-2 flex flex-wrap items-center gap-x-1 text-xs">
													{article.show_date_published ? (
														<time
															dateTime={article.date}
															className="mr-2 text-gray-600"
														>
															{article.date ? (
																dateFormatter(article.date, true)
															) : (
																<span></span>
															)}
														</time>
													) : (
														<></>
													)}
													{article.article_tags.length > 0 &&
														article.article_tags.map((tag) => (
															<p className="relative rounded-full bg-fuchsia-50 px-3 py-1.5 font-medium capitalize text-primary-light">
																{tag.title}
															</p>
														))}
												</div>
												<a href={article.url} className="">
													<p className="mt-4 text-xl font-semibold leading-tight text-gray-900">
														{article.title}
													</p>
													<p className="mt-2 line-clamp-4 text-base text-gray-500">
														{article.blurb}
													</p>
												</a>
												<div className="my-3 flex items-center">
													<div className="text-base font-medium">
														<a
															href={article.url}
															className="cursor-pointer text-primary"
														>
															{" "}
															Read More <span aria-hidden="true">&rarr;</span>
														</a>
													</div>
												</div>
											</div>
										</div>
									</a>
								</div>
							))}
						</div>
					) : (
						<div className="p-10 text-center text-base text-gray-600">
							No articles found with the selected filters.
						</div>
					)
				) : (
					<div className="p-10 text-center text-base text-gray-600">
						Loading...
					</div>
				)}
				{/* {console.log(filters)} */}
			</div>
		</div>
	);
}
