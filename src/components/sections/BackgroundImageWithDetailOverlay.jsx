import { BANNER_FALLBACK } from "../../lib/constants"

export default function BackgroundImageWithDetailOverlay({details}) {
    return (
      <div key={details.id} className="bg-white">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 py-12 sm:py-24 lg:max-w-7xl">
          <div className="relative overflow-hidden rounded-lg lg:h-96">
            <div className="absolute inset-0">
              <img
                src={details.background_image ? details.background_image.url : BANNER_FALLBACK}
                alt={details.background_image ? details.background_image.alt : "swirled fuschia background"}
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div aria-hidden="true" className="relative h-96 w-full lg:hidden" />
            <div aria-hidden="true" className="relative h-32 w-full lg:hidden" />
            <div className="absolute inset-x-0 bottom-0 rounded-bl-lg rounded-br-lg bg-purple-950 bg-opacity-80 p-6 backdrop-blur backdrop-filter sm:flex sm:items-center sm:justify-between lg:inset-x-auto lg:inset-y-0 lg:w-96 lg:flex-col lg:items-start lg:rounded-br-none lg:rounded-tl-lg">
              <div>
                <h2 className="mt-2 text-2xl font-extrabold text-white">{details.title}</h2>
                <p className="my-2 text-base text-gray-100 tracking-6">
                  {details.body}
                </p>
              </div>
              <a
                href={details.cta_link}
                className="mt-6 flex flex-shrink-0 items-center justify-center rounded-md border border-white border-opacity-25 bg-white bg-opacity-0 px-4 py-3 text-base font-medium text-white hover:bg-opacity-10 sm:ml-8 sm:mt-0 lg:ml-0 lg:w-full"
              >
                {details.cta_title}
              </a>
            </div>
          </div>
        </div>
      </div>
    )
  }
  