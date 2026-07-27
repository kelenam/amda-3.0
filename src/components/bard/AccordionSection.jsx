import classNames from '../../lib/classNames';
// import renderGraduationBardComponent from '../utilities/renderGraduationBardComponent';
import RenderBardComponent from '../../lib/RenderBardComponent';
import {
    Disclosure,
    DisclosureButton,
    DisclosurePanel,
} from '@headlessui/react';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';

export default function AccordionSection({ details, index }) {
    return details.style.value === 'graduation' ? (
        <Disclosure
            key={details.id}
            as="div"
            className="z-10 mx-auto max-w-5xl px-6 lg:px-8"
        >
            {({ open }) => (
                <dl>
                    <dt className="flex">
                        {open ? (
                            <DisclosureButton
                                className={classNames(
                                    `text-gray flex w-full items-start justify-between border border-gray-300 bg-primary px-6 py-4 text-left transition duration-300`,
                                )}
                            >
                                <p className="text-2xl font-semibold uppercase text-[#efdaac]">
                                    {details.title}
                                </p>
                                <span className="ml-6 flex h-7 items-center text-secondary">
                                    <ChevronUpIcon
                                        className="h-6 w-6"
                                        aria-hidden="true"
                                    />
                                </span>
                            </DisclosureButton>
                        ) : (
                            <DisclosureButton
                                className={classNames(
                                    `text-gray flex w-full items-start justify-between border border-gray-300 px-6 py-4 text-left ${index % 2 === 0 ? 'bg-[#efdaac]' : 'bg-[#dfca9d]'}`,
                                )}
                            >
                                <p className="text-2xl font-semibold uppercase text-primary">
                                    {details.title}
                                </p>
                                <span className="ml-6 flex h-7 items-center text-secondary">
                                    <ChevronDownIcon
                                        className="h-6 w-6"
                                        aria-hidden="true"
                                    />
                                </span>
                            </DisclosureButton>
                        )}
                    </dt>
                    <DisclosurePanel as="dd" className="accordion bg-white">
                        {details.body.map((section) =>
                            renderGraduationBardComponent(section),
                        )}
                    </DisclosurePanel>
                </dl>
            )}
        </Disclosure>
    ) : (
        <Disclosure
            key={details.id}
            as="div"
            className="z-10 mx-auto max-w-6xl px-6 lg:px-8 text-lg"
            client:load 
        >
            {({ open }) => (
                <dl>
                    <dt className="flex">
                        <DisclosureButton className="text-gray mt-1.5 flex w-full items-start justify-between bg-primary px-6 py-4 text-left">
                            <p className="text-md font-bold text-white">
                                {details.title}
                            </p>
                            <span className="ml-6 flex h-7 items-center text-white">
                                {open ? (
                                    <ChevronUpIcon
                                        className="h-6 w-6"
                                        aria-hidden="true"
                                    />
                                ) : (
                                    <ChevronDownIcon
                                        className="h-6 w-6"
                                        aria-hidden="true"
                                    />
                                )}
                            </span>
                        </DisclosureButton>
                    </dt>
                    <DisclosurePanel as="dd" className="accordion">
                        {details.body.map((section) =>
                            RenderBardComponent(section),
                        )}
                    </DisclosurePanel>
                </dl>
            )}
        </Disclosure>
    );
}
