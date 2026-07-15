import HtmlToReact from 'html-to-react';
const htmlToReact = new HtmlToReact.Parser();

export default function GraduationListing({ details }) {
    const list = details.list ? details.list.split('<hr>') : [''];
    return (
        <section className="px-4 font-serif md:px-6 lg:px-8 xl:px-8">
            <div className="graduation-listing grid grid-cols-3 pl-0 sm:mr-6 sm:pl-4">
                {list.map((section) => (
                    <div className="graduation-col">
                        {htmlToReact.parse(section)}
                    </div>
                ))}
            </div>
            {details.footnote && (
                <p className="mx-auto text-center text-sm italic text-gray-800 pt-10 pb-4">
                    {htmlToReact.parse(details.footnote)}
                </p>
            )}
        </section>
    );
}