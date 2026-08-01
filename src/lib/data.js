import { data } from "../page-data.json";

export function getPageData(slug) {
    //TODO: Add error handling to page redirect
    const pageData = data.filter((item) => item.slug === slug || `/${item.slug}` === slug);
    // if (pageData[0].page_content.filter(item => item.type === "accordion"))

    return pageData[0];
}
