import ReactPlayer from 'react-player';

export default function HomepageVideo({page_details}) {
	return (
		<div className="absolute inset-0 w-screen overflow-hidden">
			<ReactPlayer
				className="aspect-video w-full"
				width="auto"
				height="auto"
				controls={false}
				playing={true}
				muted={true}
				loop={true}
				url={
					page_details.background_video
						? page_details.background_video
						: "https://vimeo.com/770007966/931d08a3f1"
				}
				config={{ file: { attributes: { playsInline: true } } }}
			/>
			<div className="absolute inset-0 overflow-hidden bg-black opacity-0 md:opacity-55"></div>
		</div>
	);
ff}
