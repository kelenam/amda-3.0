'use client';

import {
    Dialog,
    DialogBackdrop,
    DialogPanel,
    Disclosure,
    DisclosureButton,
    DisclosurePanel,
    Popover,
    PopoverButton,
    PopoverGroup,
    PopoverPanel,
} from '@headlessui/react';
import { ChevronDownIcon } from '@heroicons/react/20/solid';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';

export default function FilterBar({ sections, inputState, handleTagToggle }) {
    const [open, setOpen] = useState(false);

    return (
        <div className="bg-white">
            {/* Mobile filter dialog */}
            <Dialog
                open={open}
                onClose={setOpen}
                className="relative z-40 sm:hidden"
            >
                <DialogBackdrop
                    transition
                    className="fixed inset-0 bg-black bg-opacity-25 transition-opacity duration-300 ease-linear data-[closed]:opacity-0"
                />

                <div className="fixed inset-0 z-40 flex">
                    <DialogPanel
                        transition
                        className="relative ml-auto flex h-full w-full max-w-xs transform flex-col overflow-y-auto bg-white py-4 pb-12 shadow-xl transition duration-300 ease-in-out data-[closed]:translate-x-full"
                    >
                        <div className="flex items-center justify-between px-4">
                            <h2 className="text-lg font-medium text-gray-900">
                                Filters
                            </h2>
                            <button
                                type="button"
                                onClick={() => setOpen(false)}
                                className="-mr-2 flex h-10 w-10 items-center justify-center rounded-md bg-white p-2 text-gray-400"
                            >
                                <span className="sr-only">Close menu</span>
                                <XMarkIcon
                                    aria-hidden="true"
                                    className="h-6 w-6"
                                />
                            </button>
                        </div>

                        {/* Filters */}
                        <form className="mt-4">
                            {sections.map((section) => (
                                <Disclosure
                                    key={section.id}
                                    as="div"
                                    className="border-t border-gray-200 px-4 py-6"
                                >
                                    <h3 className="-mx-2 -my-3 flow-root">
                                        <DisclosureButton className="group flex w-full items-center justify-between bg-white px-2 py-3 text-sm text-gray-400">
                                            <span className="font-medium text-gray-900">
                                                {section.title}
                                            </span>
                                            <span className="ml-6 flex items-center">
                                                <ChevronDownIcon
                                                    aria-hidden="true"
                                                    className="h-5 w-5 rotate-0 transform group-data-[open]:-rotate-180"
                                                />
                                            </span>
                                        </DisclosureButton>
                                    </h3>
                                    <DisclosurePanel className="pt-6">
                                        <div className="space-y-4">
                                            {section.filters.map((option) => (
                                                <div
                                                    key={option.slug}
                                                    className="group flex items-center"
                                                >
                                                    <input
                                                        defaultValue={
                                                            option.slug
                                                        }
                                                        defaultChecked={
                                                            inputState.includes(
                                                                `filter-${option.slug}`,
                                                            )
                                                                ? true
                                                                : false
                                                        }
                                                        id={`filter-${option.slug}`}
                                                        name={`${section.id}[]`}
                                                        type="checkbox"
                                                        className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-secondary"
                                                        onClick={() =>
                                                            handleTagToggle(
                                                                option.slug,
                                                            )
                                                        }
                                                    />
                                                    <label
                                                        htmlFor={`filter-${option.slug}`}
                                                        className="ml-3 text-sm text-gray-500"
                                                    >
                                                        {option.title}
                                                    </label>
                                                </div>
                                            ))}
                                        </div>
                                    </DisclosurePanel>
                                </Disclosure>
                            ))}
                        </form>
                    </DialogPanel>
                </div>
            </Dialog>

            {/* Filters */}
            <section aria-labelledby="filter-heading">
                <h2 id="filter-heading" className="sr-only">
                    Filters
                </h2>
                <div className="border-b border-gray-200 bg-white pb-4">
                    <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                        <div
                            as="div"
                            className="relative inline-block text-left"
                        >
                            <div>
                                <p className="group hidden justify-center font-medium text-gray-700 hover:text-gray-900 sm:inline-flex">
                                    Filters
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={() => setOpen(true)}
                            className="inline-block font-medium text-gray-700 hover:text-gray-900 sm:hidden"
                        >
                            Filters
                        </button>

                        <div className="hidden sm:block">
                            <div className="flow-root">
                                <PopoverGroup className="-mx-4 flex items-center divide-x divide-gray-200">
                                    {sections.map((section) => (
                                        <Popover
                                            key={section.id}
                                            className="relative inline-block px-4 text-left"
                                        >
                                            <PopoverButton className="group inline-flex justify-center text-sm font-medium text-gray-700 hover:text-gray-900">
                                                {section.title}
                                                <ChevronDownIcon
                                                    aria-hidden="true"
                                                    className="-mr-1 ml-1 h-5 w-5 flex-shrink-0 text-gray-400 group-hover:text-gray-500"
                                                />
                                            </PopoverButton>

                                            <PopoverPanel
                                                transition
                                                className="absolute right-0 z-10 mt-2 origin-top-right rounded-md bg-white p-4 shadow-2xl ring-1 ring-black ring-opacity-5 transition focus:outline-none data-[closed]:scale-95 data-[closed]:transform data-[closed]:opacity-0 data-[enter]:duration-100 data-[leave]:duration-75 data-[enter]:ease-out data-[leave]:ease-in"
                                            >
                                                <form className="space-y-4">
                                                    {section.filters.map(
                                                        (option, optionIdx) => (
                                                            <div
                                                                key={
                                                                    option.slug
                                                                }
                                                                className="group flex items-center"
                                                            >
                                                                <input
                                                                    defaultValue={
                                                                        option.slug
                                                                    }
                                                                    defaultChecked={
                                                                        inputState.includes(
                                                                            `filter-${option.slug}`,
                                                                        )
                                                                            ? true
                                                                            : false
                                                                    }
                                                                    id={`filter-${option.slug}`}
                                                                    name={`${section.id}[]`}
                                                                    type="checkbox"
                                                                    className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-secondary"
                                                                    onClick={() =>
                                                                        handleTagToggle(
                                                                            option.slug,
                                                                        )
                                                                    }
                                                                />
                                                                <label
                                                                    htmlFor={`filter-${option.slug}`}
                                                                    className="ml-3 whitespace-nowrap pr-6 text-sm font-medium text-gray-900"
                                                                >
                                                                    {
                                                                        option.title
                                                                    }
                                                                </label>
                                                            </div>
                                                        ),
                                                    )}
                                                </form>
                                            </PopoverPanel>
                                        </Popover>
                                    ))}
                                </PopoverGroup>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
