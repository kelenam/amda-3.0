import ReactPlayer from "react-player";

export default function VideoEmbed({ details }) {
    return (
        <div className="relative mx-auto pt-2 px-6 lg:px-8 max-w-md sm:max-w-6xl">
            <ReactPlayer
                className="aspect-video"
                width="auto"
                height="auto"
                controls={true}
                url={details.video}
                src={details.video}
                />
        </div>
    );
}
