
export default function Work() {
	return (
		<section className="work section" id="work">
			<h2 className="section-title">Work</h2>
			<div className="work__container bd-grid">
				{[1,2,3,4,5,6].map((n) => (
					<a href="#" className="work__img" key={n}>
						<img src={`/img/work${n}.jpg`} alt={`Work ${n}`} />
					</a>
				))}
			</div>
		</section>
	);
}
