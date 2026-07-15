import HtmlToReact from 'html-to-react';
const htmlToReact = new HtmlToReact.Parser();

export default function GuestSpeaker({ details }) {
    return (
        <section className="px-4 md:px-6 lg:px-8 xl:px-8 font-serif">
            <div className="mx-auto grid grid-cols-3 pt-6">
                <div className="sm:col-span-1 flex flex-col col-span-3 pb-4">
                    <img className="rounded-lg"width="200" height="250" src={details.image.url} alt={`${details.guest_name} headshot`} />
                    <h3 className="font-sans text-primary text-xl font-bold">{details.guest_name}</h3>
                    <p><strong>{details.guest_detail}</strong></p>
                </div>
                <div className="sm:col-span-2 whitespace-pre-wrap col-span-3 sm:pl-4 pl-0 sm:mr-6">
                    {details.content && htmlToReact.parse(details.content)}
                </div>
            </div>
        </section>
    );
}
