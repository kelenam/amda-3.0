export const BANNER_FALLBACK = "https://amda-main.s3.amazonaws.com/assets/dark-fuchsia-bg.jpg";
export const API_URL = "https://cms-amda.frb.io/api";
export const COMPONENTS = {
    "text": "Text",
    "cta_group": "CtaGroup"
}
export default function hexToVariables(color = "#5A206C") {
    return {
        '#000': "bg-white",
        '#fff': "bg-black",
        '#5A206C': "bg-primary",
        '#A51890': "bg-secondary",
        '#2F1748': "bg-secondary2",
        '#C61786': "bg-secondary3",
        '#44BFF3': "bg-tertiary"
    }[color];
}
