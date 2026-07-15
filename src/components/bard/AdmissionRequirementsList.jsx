import {
	Disclosure,
	DisclosureButton,
	DisclosurePanel,
} from "@headlessui/react";
import { PlusIcon, MinusIcon } from "@heroicons/react/24/outline";
import HtmlToReact from "html-to-react";
import { useState, useEffect } from "react";
import { fetchEntry } from "../../lib/api";

const htmlToReact = new HtmlToReact.Parser();

export default function AdmissionRequirementsList({ details }) {
	const [data, setData] = useState();
	const adReqFilterIds = details.admission_requirements.reduce((acc, req) => acc + `${req.id}|`, '');
    useEffect(() => {
        useFetch(
            `/collections/admission_requirements/entries?filter[id:in]=${adReqFilterIds}&sort=sort_order`,
            setData,
        );
    }, []);

	return (
		<div className="bg-white mx-auto max-w-7xl px-6 lg:px-8">
			<section
				aria-labelledby="features-heading"
				className="mx-auto max-w-6xl pt-14 pb-12 sm:px-2 lg:px-8"
			>
				<div className="mx-auto max-w-2xl px-4 lg:max-w-none lg:px-0">
					<div className="max-w-3xl">
						<p className="text-base font-semibold leading-7 bg-gradient-to-r to-secondary-lighter from-primary-light bg-clip-text text-transparent">
							{details.tagline && details.tagline}
						</p>
						<h2
							id={
								details.title
									? details.title.replace(/\s+/g, "-").toLowerCase()
									: ""
							}
							className="text-3xl font-bold tracking-tight text-hsc:primary sm:text-4xl"
						>
							{details.title}
						</h2>
						<p className="mt-4 text-gray-500">
							{details.description && htmlToReact.parse(details.description)}
						</p>
					</div>
					<dl className="mt-6 space-y-6 divide-y divide-gray-900/10">
						{data && data.length > 0 ? (
							data.map((req, index) => (
								<Disclosure as="div" key={req.title} className="pt-6">
									{({ open }) => (
										<>
											<dt>
												<DisclosureButton className="flex w-full items-start justify-between text-left text-gray-900">
													<span className="text-base font-semibold leading-7">
														{`${index + 1}. `}
														{req.title}
													</span>
													<span className="ml-6 flex h-7 items-center">
														{open ? (
															<MinusIcon
																className="h-6 w-6"
																aria-hidden="true"
															/>
														) : (
															<PlusIcon
																className="h-6 w-6"
																aria-hidden="true"
															/>
														)}
													</span>
												</DisclosureButton>
											</dt>
											<DisclosurePanel as="dd" className="mt-2 pr-12">
												<div className="">
													{req.content.map((section) =>
														DelegateComponent(section)
													)}
												</div>
											</DisclosurePanel>
										</>
									)}
								</Disclosure>
							))
						) : (
							<>Coming Soon!</>
						)}
					</dl>
				</div>
			</section>
		</div>
	);
}
