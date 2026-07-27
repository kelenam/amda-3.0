import ReactPlayer from "react-player";

export default function VideoGallery({ details }) {
	return (
		<div className="relative mx-auto pt-2 px-6 lg:px-8 max-w-md sm:max-w-6xl">
			<div className="mx-auto mt-6 grid max-w-2xl grid-cols-1 gap-x-4 gap-y-4 lg:mx-0 lg:max-w-none md:grid-cols-2 lg:grid-cols-4">
				{details.videos.map((video) => (
                    <div>
					<ReactPlayer
                        key={video.id}
						className="aspect-video"
						width="auto"
						height="auto"
						controls={true}
						light={true}
						url={video.video}
						src={video.video}
					/>
					{video.title && <p className="text-sm text-center font-light pt-1">{video.title}</p>}
                    </div>
				))}
			</div>
		</div>
	);
}
