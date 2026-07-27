import classNames from '../../lib/classNames';
import RenderBardComponent from '../RenderBardComponent';
/* -------------------------------------------------------------------------- */
/*                       HTML (Bard) Processing + React                       */
/* -------------------------------------------------------------------------- */
export default function GraduationProgram({ page_details }) {
    return (
        <div className={classNames('bg-[#f6ebd3]', 'overflow-y-hidden')}>
            <Head>
                <title>{page_details.display_title}</title>
                <meta charset="utf-8" name="description" content="" />
                <meta name="robots" content="noIndex" />
                <meta name="theme-color" content="#f6ebd3"/>
            </Head>
            <div className="pb-60 pt-10 sm:pt-20">
                <div className="pb-6">
                    <img
                        className="mx-auto max-w-3xl py-2"
                        src={page_details.banner.url}
                        alt=""
                    />
                    <h1 className="text-center font-serif text-3xl font-bold uppercase text-primary sm:text-4xl">
                        {page_details.display_title}
                    </h1>
                    <h2 className="text-center font-serif text-2xl uppercase text-primary">
                        {page_details.subtitle}
                    </h2>
                </div>
                {page_details.page_content.map((section, index) =>
                    RenderBardComponent(section, {}, false, index),
                )}
                <div className="flex center py-10">
                    <a
                        className="mx-auto text-center font-semibold font-serif text-2xl text-primary"
                        href="/"
                    >
                        amda.edu
                    </a>
                </div>
            </div>
        </div>
    );
}
