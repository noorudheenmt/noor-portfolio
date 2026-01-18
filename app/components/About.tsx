
export default function About() {
	return (
		<section className="about section" id="about">
			<h2 className="section-title">About</h2>
			<div className="about__container bd-grid">
				<div className="about__img">
					<img src="/img/about.jpg" alt="About Noor" />
				</div>
				<div style={{ marginTop: 20 }}>
					<h2 className="about__subtitle">I am Noor</h2>
					<p className="about__text">
						MCA student proficient in Node.js, JavaScript, Express.js, MongoDB, React, and SQL. Possesses a solid foundation in problem-solving and algorithms, enabling the creation of robust and effective software solutions.
					</p>
					<a href="/cv/MOHAMMED%20NOORUDHEEN%20MT.pdf" download className="button">Download CV</a>
				</div>
			</div>
		</section>
	);
}
