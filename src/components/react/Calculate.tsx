import { useEffect, useRef, useState } from 'react';
import { animate } from '@motionone/dom';

export default function Calculate() {
	const [score, setScore] = useState(0);
	const [passed, setPassed] = useState(false);
	const codeBlockRef = useRef<HTMLPreElement>(null);

	useEffect(() => {
		// Calculate score from localStorage
		const emmiScore = parseInt(localStorage.getItem('emmiScore') || '0');
		const charlotteScore = parseInt(localStorage.getItem('charlotteScore') || '0');
		const aaronScore = parseInt(localStorage.getItem('aaronScore') || '0');

		const totalScore = emmiScore + charlotteScore + aaronScore;
		setScore(totalScore);
		setPassed(totalScore >= 3);

		// Animate code block sliding in from left
		if (codeBlockRef.current) {
			codeBlockRef.current.style.transform = 'translateX(-100vw)';

			animate(
				codeBlockRef.current,
				{ transform: 'translateX(0)' },
				{
					duration: 1.6,
					easing: 'ease-in-out'
				}
			);
		}
	}, []);

	const handleNext = () => {
		if (codeBlockRef.current) {
			const animation = animate(
				codeBlockRef.current,
				{ transform: 'translateX(100vw)' },
				{
					duration: 1.6,
					easing: 'ease-in'
				}
			);

			animation.finished.then(() => {
				// Create a temporary link and click it to use View Transitions
				const link = document.createElement('a');
				link.href = '/end';
				link.style.display = 'none';
				document.body.appendChild(link);
				link.click();
				document.body.removeChild(link);
			});
		} else {
			const link = document.createElement('a');
			link.href = '/end';
			link.style.display = 'none';
			document.body.appendChild(link);
			link.click();
			document.body.removeChild(link);
		}
	};

	return (
		<div className="font-sans min-h-screen w-full bg-gray-200">
			<main className="h-screen flex justify-center font-serif">
				<section className="flex flex-col justify-center items-center h-screen gap-6">
					{passed ? (
						<div className="text-4xl font-bold text-center">
							Congrats you passed the ATS
						</div>
					) : (
						<div className="text-4xl font-bold text-center">
							You failed the ATS scanner
						</div>
					)}
					<div className="text-2xl font-semibold text-center">
						Score: <span>{score}</span>/3
					</div>
					<pre
						ref={codeBlockRef}
						className="bg-white text-sm p-8 rounded-md shadow-md max-w-2xl overflow-x-auto"
					>
{`function submitResume(resume, ats) {
  atsReview(resume, ats);
  Pray :/
}

function atsReview(resume, ats) {
  let score = 0;

  if (resume.experiences.includes(ats.experienceReq)) {
    score++;
  }
  if (resume.education === ats.educationReq) {
    score++;
  }
  // keyword matching:
  if (Math.random() * 10 <= 9) {
    score++; // luck bonus
  }

  if (score >= 3) {
    console.log("ATS says: PASS (miraculously).");
  } else {
    console.log("ATS says: REJECT (as expected).");
  }
}`}
					</pre>
					<button
						onClick={handleNext}
						className="bg-white text-black px-8 py-3 rounded-md font-bold text-lg cursor-pointer transition-colors hover:bg-gray-200"
					>
						Next
					</button>
				</section>
			</main>
		</div>
	);
}
