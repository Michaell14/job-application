import { useEffect, useRef, useState } from 'react';
import { animate } from '@motionone/dom';
import backgroundSvg from '../../assets/background.svg';

interface ResumeReviewProps {
	rejectHref: string;
	acceptHref: string;
	resumeText: string;
	codeText: string;
	pointsOnAccept?: boolean;
	pointsOnReject?: boolean;
	pageId?: string;
}

export default function ResumeReview({
	rejectHref,
	acceptHref,
	resumeText,
	codeText,
	pointsOnAccept = false,
	pointsOnReject = false,
	pageId = ''
}: ResumeReviewProps) {
	const [buttonsEnabled, setButtonsEnabled] = useState(false);
	const resumeContainerRef = useRef<HTMLDivElement>(null);
	const rejectLinkRef = useRef<HTMLAnchorElement>(null);
	const acceptLinkRef = useRef<HTMLAnchorElement>(null);

	useEffect(() => {
		// Reset score on mount
		if (pageId) {
			localStorage.setItem(`${pageId}Score`, '0');
		}

		// Disable buttons initially
		setButtonsEnabled(false);

		// Force reset position to start from bottom
		if (resumeContainerRef.current) {
			resumeContainerRef.current.style.transform = 'translateY(100vh)';

			// Animate resume container sliding in
			const animation = animate(
				resumeContainerRef.current,
				{ transform: 'translateY(0)' },
				{
					duration: 1.6,
					easing: 'ease-in-out'
				}
			);

			// Re-enable buttons when animation completes
			animation.finished.then(() => {
				setButtonsEnabled(true);
			});
		}
	}, [pageId]);

	const handleNavigation = (href: string, isCorrect: boolean) => {
		// Disable buttons when animation starts
		setButtonsEnabled(false);

		// Set score for this page
		if (pageId) {
			if (isCorrect) {
				// 90% chance to get a point when correct
				const getsPoint = Math.random() < 0.9;
				localStorage.setItem(`${pageId}Score`, getsPoint ? '1' : '0');
			} else {
				// Wrong answer gives 0 points
				localStorage.setItem(`${pageId}Score`, '0');
			}
		}

		if (resumeContainerRef.current) {
			// Prefetch the next page
			const link = document.createElement('link');
			link.rel = 'prefetch';
			link.href = href;
			document.head.appendChild(link);

			// Animate sliding up and out
			const animation = animate(
				resumeContainerRef.current,
				{ transform: 'translateY(-100vh)' },
				{
					duration: 1.6,
					easing: 'ease-in-out'
				}
			);

			// Navigate after animation using View Transitions
			animation.finished.then(() => {
				setTimeout(() => {
					// Create a temporary link and click it to use View Transitions
					const link = document.createElement('a');
					link.href = href;
					link.style.display = 'none';
					document.body.appendChild(link);
					link.click();
					document.body.removeChild(link);
				}, 100);
			}).catch(() => {
				setTimeout(() => {
					const link = document.createElement('a');
					link.href = href;
					link.style.display = 'none';
					document.body.appendChild(link);
					link.click();
					document.body.removeChild(link);
				}, 1700);
			});
		} else {
			const link = document.createElement('a');
			link.href = href;
			link.style.display = 'none';
			document.body.appendChild(link);
			link.click();
			document.body.removeChild(link);
		}
	};

	const handleReject = (e: React.MouseEvent) => {
		e.preventDefault();
		handleNavigation(rejectHref, pointsOnReject);
	};

	const handleAccept = (e: React.MouseEvent) => {
		e.preventDefault();
		handleNavigation(acceptHref, pointsOnAccept);
	};

	return (
		<div className="font-sans h-screen">
			<img
				src={backgroundSvg.src}
				alt=""
				className="fixed top-0 left-0 w-full h-full -z-10 blur-[100px]"
			/>
			<main className="h-screen flex justify-center items-center font-serif">
				<section className="flex justify-center gap-16 items-start">
					<div
						ref={resumeContainerRef}
						className="resume-container p-8 min-h-[460px] shadow-lg w-lg"
					>
						<pre className="resume-text">
{resumeText}
						</pre>
					</div>
					<div className="flex flex-col gap-6 w-md">
						<pre className="code-text text-sm text-black whitespace-pre-wrap font-mono">
{codeText}
						</pre>
						<div className="flex gap-4">
							<a
								ref={rejectLinkRef}
								href={rejectHref}
								onClick={handleReject}
								className="button-link"
								style={{
									pointerEvents: buttonsEnabled ? 'auto' : 'none',
									opacity: buttonsEnabled ? 1 : 0.5
								}}
							>
								<p className="text-2xl font-bold text-[#711313] bg-[#ead1d1] border-2 border-[#da8d8d] rounded-md p-2 hover:cursor-pointer hover:bg-[#da8d8d] hover:text-white transition-colors">
									Reject
								</p>
							</a>
							<a
								ref={acceptLinkRef}
								href={acceptHref}
								onClick={handleAccept}
								className="button-link"
								style={{
									pointerEvents: buttonsEnabled ? 'auto' : 'none',
									opacity: buttonsEnabled ? 1 : 0.5
								}}
							>
								<p className="text-2xl font-bold text-[#3e5f4a] bg-[#D5EFDE] border-2 border-[#98c7a9] rounded-md p-2 hover:cursor-pointer hover:bg-[#98c7a9] hover:text-white transition-colors">
									Accept
								</p>
							</a>
						</div>
					</div>
				</section>
			</main>

			<style>{`
				.resume-container {
					background-color: #faf9f6;
					background-image:
						repeating-linear-gradient(
							0deg,
							transparent,
							transparent 20px,
							rgba(0, 0, 0, 0.02) 20px,
							rgba(0, 0, 0, 0.02) 21px
						);
					border: 1px solid #e5e5e5;
					border-radius: 2px;
					box-shadow:
						0 4px 6px rgba(0, 0, 0, 0.1),
						0 1px 3px rgba(0, 0, 0, 0.08),
						inset 0 0 0 1px rgba(255, 255, 255, 0.5);
					position: relative;
					transform: translateY(100vh);
				}

				.resume-container::before {
					content: '';
					position: absolute;
					top: 0;
					left: 0;
					right: 0;
					bottom: 0;
					background:
						radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
						radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 50%);
					pointer-events: none;
					border-radius: 2px;
				}

				.resume-text {
					background: linear-gradient(14deg, #d83333 0%, #f041ff 100%);
					-webkit-background-clip: text;
					-webkit-text-fill-color: transparent;
					background-clip: text;
					white-space: pre-wrap;
					word-wrap: break-word;
					overflow-wrap: break-word;
					word-break: break-word;
					max-width: 100%;
					position: relative;
					z-index: 1;
				}

				.code-text {
					background: none;
					-webkit-background-clip: unset;
					-webkit-text-fill-color: black;
					background-clip: unset;
					color: black;
				}

				.button-link {
					transition: opacity 0.3s ease-in-out;
				}
			`}</style>
		</div>
	);
}
