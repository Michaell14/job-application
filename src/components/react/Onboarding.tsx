import { useState, useRef } from 'react';

export default function Onboarding() {
	const [buttonDisabled, setButtonDisabled] = useState(true);
	const [showTooltip, setShowTooltip] = useState(false);
	const videoRef = useRef<HTMLVideoElement>(null);

	const handleVideoPlay = () => {
		setButtonDisabled(false);
		setShowTooltip(false);
	};

	return (
		<div className="font-sans min-h-screen w-full bg-gray-200">
			<main className="h-screen flex justify-center font-serif">
				<section className="flex flex-col justify-center items-center h-screen gap-6">
					<video
						ref={videoRef}
						controls
						preload="metadata"
						className="w-[70vw] h-auto"
						onPlay={handleVideoPlay}
					>
						<source src="/videos/onboarding.mp4" type="video/mp4" />
						Your browser does not support the video tag.
					</video>
					<div
						className="relative inline-block group"
						onMouseEnter={() => buttonDisabled && setShowTooltip(true)}
						onMouseLeave={() => setShowTooltip(false)}
					>
						<a href="/resume/emmi">
							<button
								disabled={buttonDisabled}
								className="bg-white text-black px-8 py-3 rounded-md font-bold text-lg cursor-pointer transition-colors hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none"
							>
								Next
							</button>
						</a>
						<div
							className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-gray-800 text-white text-sm rounded-md whitespace-nowrap pointer-events-none transition-opacity z-10 ${
								showTooltip && buttonDisabled ? 'opacity-100' : 'opacity-0'
							}`}
						>
							You must be onboarded first
						</div>
					</div>
				</section>
			</main>
		</div>
	);
}
