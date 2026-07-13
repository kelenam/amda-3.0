import HtmlToReact from "html-to-react";

const htmlToReact = new HtmlToReact.Parser();

export default function HtmlBlock({ data }) {
    return (
        <div class="cms">
            {htmlToReact.parse(data)}
        </div>    
    );
}
