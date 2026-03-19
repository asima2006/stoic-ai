import Link from "next/link";

export default function LandingPage() {
	return (
		<main className="min-h-screen flex items-center justify-center px-6 py-10">
			<section className="w-full max-w-3xl text-center flex flex-col items-center gap-8">
				<p
					className="fade-up fade-up-1"
					style={{
						fontFamily: "var(--font-cinzel)",
						letterSpacing: "0.4em",
						textTransform: "uppercase",
						fontSize: "10px",
						color: "var(--text-muted)",
					}}
				>
					Stoic.ai
				</p>

				<h1
					className="fade-up fade-up-2"
					style={{
						fontFamily: "var(--font-cinzel)",
						fontSize: "clamp(2rem, 4vw, 3.8rem)",
						lineHeight: 1.05,
						letterSpacing: "0.04em",
						color: "var(--gold-light)",
						textTransform: "uppercase",
						margin: 0,
					}}
				>
					Audience with an Emperor
				</h1>

				<div className="fade-up fade-up-3 w-full">
					<p
						className="typewriter-text"
						style={{
							fontFamily: "var(--font-fell)",
							fontSize: "clamp(1rem, 2.4vw, 1.5rem)",
							color: "var(--text-primary)",
							fontStyle: "italic",
							lineHeight: 1.7,
							margin: "0 auto",
						}}
					>
						You have power over your mind, not outside events. Realize this, and you will find strength.
					</p>
				</div>

				<p
					className="fade-up fade-up-4"
					style={{
						fontFamily: "var(--font-fell)",
						fontStyle: "italic",
						color: "var(--text-muted)",
						fontSize: "14px",
					}}
				>
					Marcus Aurelius, Meditations
				</p>

				<div className="ornament fade-up fade-up-4 w-full max-w-xl" />

				<Link href="/chat" className="fade-up fade-up-5 btn-gold px-8 py-3 text-xs">
					Seek Counsel
				</Link>
			</section>
		</main>
	);
}
