import backgroundSvg from '../../assets/background.svg';

export default function End() {
	return (
		<div className="font-sans h-screen">
			<img
				src={backgroundSvg.src}
				alt=""
				className="fixed top-0 left-0 w-full h-full -z-10 blur-[100px]"
			/>
			<main className="h-screen flex justify-center font-serif">
				<section className="flex flex-col justify-center items-center h-screen">
					<p className="text-6xl">The End.</p>
					<video controls preload="metadata" className="w-[70vw] h-auto">
						<source src="/videos/theend.MP4" type="video/mp4" />
						Your browser does not support the video tag.
					</video>
					<a href="/">
						<p className="text-3xl bg-white rounded-md p-2 mt-8 hover:cursor-pointer hover:bg-gray-100">
							Try again?
						</p>
					</a>
				</section>
			</main>
		</div>
	);
}
