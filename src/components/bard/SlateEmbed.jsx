import classNames from "../../lib/classNames";
// import passUTMParameters from "../utilities/passUTMParameters";
import useScript from "../utilities/useScript";

export default function SlateEmbed({ details }) {
    return (
        <div
        id={details.div_id}
        className={classNames("relative mx-auto", details.full_width ? "" : " max-w-6xl px-6 lg:px-8", details.style_class && details.style_class.key)}
        >
            Loading...
            {useScript(`${details.script_source + ((location.search.length > 1) ? '&' + location.search.substring(1) : '')}`)}
        </div>
    );
}
