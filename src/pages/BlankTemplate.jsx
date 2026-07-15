import StandardLayout from '@/Layouts/StandardLayout';
import classNames from "../../lib/classNames";
import RenderBardComponent from '@/Utilities/RenderBardComponent';

/* -------------------------------------------------------------------------- */
/*                       HTML (Bard) Processing + React                       */
/* -------------------------------------------------------------------------- */
export default function BlankTemplate({ page_details, origin }) {
    return page_details.standard_layout ? (
        <StandardLayout
            title={
                page_details.display_title
                    ? page_details.display_title
                    : page_details.title
            }
            metaTitle={
                page_details.meta_page_title
                    ? page_details.meta_page_title
                    : page_details.display_title
                      ? page_details.display_title
                      : page_details.title
            }
            metaDescription={
                page_details.meta_page_description
                    ? page_details.meta_page_description
                    : ''
            }
            metaImage={
                page_details.meta_page_thumbnail
                    ? page_details.meta_page_thumbnail.url
                    : 'https://amda-main.s3.amazonaws.com/assets/amda2024_logos-purple_wordmark-600px.png'
            }
        >
            {/* ------------------------------- Content Body ---------------------------------  */}
            <div className="pb-12">
                <div className="flex">
                    <div className="flex-0 grow">
                        {page_details.page_content.map((section) =>
                            RenderBardComponent(section),
                        )}
                    </div>
                </div>
            </div>
        </StandardLayout>
    ) : (
        <div className={page_details.background_color ? classNames(`bg-[#f6ebd3]`) : 'bg-white'}>
            <div className="pt-24 pb-60">
            {page_details.page_content.map((section) =>
                RenderBardComponent(section),
            )}
            </div>
        </div>
    );
}
