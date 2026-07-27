export default function dateFormatter(date, addComma = false) {
    date = date.includes("T") ? date.split("T")[0] : date;
    // Needed to convert '-' to '/' to fix off-by-one date issue
    // yyyy-mm-dd even without a timestamp it gets considered with locale 
    // consideration while yyyy/mm/dd does not. Strange.
    date = date.replace(/\-/g, '/')
    const d = new Date(date).toDateString();
    let dateArr = d.split(" ");
    dateArr[2] = addComma ? dateArr[2] + "," : dateArr[2];
    dateArr.shift();
    return dateArr.join(" ");
}
