import Image from "next/image";

const services = [
	{
		title: "Interior Design",
		label: "Tailored living spaces",
		description:
			"Transform your home into a refined, functional sanctuary with bespoke interiors, space planning, color palettes, and curated finishes that reflect your lifestyle.",
		image:
			"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
	},
	{
		title: "Modular Kitchen",
		label: "Smart culinary spaces",
		description:
			"Design efficient, stylish modular kitchens with premium hardware, elegant finishes, and intelligent storage solutions crafted for modern Pune homes.",
		image:
			"https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80",
	},
	{
		title: "Home Renovation",
		label: "Complete modernization",
		description:
			"Revitalize dated spaces with seamless home renovation services that include structural updates, finishes, flooring, painting, and turnkey execution.",
		image:
			"https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
	},
	{
		title: "Furniture Repair",
		label: "Restoration with precision",
		description:
			"Extend the life of your cherished furniture with expert repairs, polishing, upholstery touch-ups, and durable craftsmanship that restores beauty and function.",
		image:
			"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
	},
	{
		title: "Furniture Assembling",
		label: "Fast, careful installation",
		description:
			"From flat-pack essentials to custom furniture, our skilled team ensures accurate assembly, alignment, and finishing without damage to your new pieces.",
		image:
			"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80",
	},
	{
		title: "Carpenter Contractor",
		label: "Built to last",
		description:
			"Get dependable carpentry solutions for custom joinery, cabinetry, partitions, wardrobes, and finishing details handled by experienced craftsmen.",
		image:
			"https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
	},
];

const highlights = [
	"Home design and execution services across Pune",
	"Skilled team with premium material recommendations",
	"Transparent estimates and on-time delivery",
	"Tailored solutions for apartments, bungalows, and villas",
];

const serviceAreas = [
	"Baner",
	"Kharadi",
	"Wakad",
	"Hinjewadi",
	"Shivajinagar",
	"Viman Nagar",
	"Kalyani Nagar",
	"Pimpri Chinchwad",
	"Aundh",
	"Kondhwa",
	"Yerawada",
	"Bavdhan",
];

const processSteps = [
	{
		number: "01",
		title: "Consultation",
		text: "We listen to your needs, budget, timeline, and style preferences to create the right direction.",
	},
	{
		number: "02",
		title: "Design & Planning",
		text: "Our team creates practical layouts, material recommendations, and execution planning for a smooth experience.",
	},
	{
		number: "03",
		title: "Execution",
		text: "Skilled artisans and contractors work with precision, maintaining quality and cleanliness throughout the project.",
	},
	{
		number: "04",
		title: "Handover",
		text: "We finalize the details, ensure finishing perfection, and hand you a space ready to enjoy and admire.",
	},
];

export default function Home() {
	return (
		<main className="page-shell">
			<header className="topbar">
				<div className="brand-wrap">
					<Image
						src="/logo.png"
						alt="Expert Home Services logo"
						width={120}
						height={120}
						priority
						className="brand-logo"
					/>
					<div>
						<p className="brand-name">Expert Home Services</p>
						<span className="brand-tag">
							Pune • Interior • Renovation • Carpentry
						</span>
					</div>
				</div>
				<nav className="nav" aria-label="Main navigation">
					<a href="#services">Services</a>
					<a href="#about">About</a>
					<a href="#process">Process</a>
					<a href="#contact">Contact</a>
				</nav>
				<a href="#contact" className="primary-button">
					Book a Consultation
				</a>
			</header>

			<section className="hero">
				<div className="hero-copy">
					<p className="eyebrow">Expert Home Services in Pune</p>
					<h1>
						Crafting beautiful, functional homes with premium design and trusted
						craftsmanship.
					</h1>
					<p className="hero-text">
						From interior design and modular kitchens to furniture repair and
						renovation, we create spaces that feel elevated, efficient, and
						distinctly yours across Pune.
					</p>
					<div className="cta-row">
						<a href="#services" className="primary-button">
							Explore Services
						</a>
						<a href="tel:+919404548587" className="secondary-button">
							Call Now
						</a>
					</div>
					<div
						className="stats-row"
						aria-label="Business statistics"
					>
						<div>
							<strong>500+</strong>
							<span>Projects Delivered</span>
						</div>
						<div>
							<strong>10+</strong>
							<span>Years of Craft</span>
						</div>
						<div>
							<strong>Pune</strong>
							<span>Service Coverage</span>
						</div>
					</div>
				</div>

				<div
					className="hero-visual"
					aria-label="Modern home interior showcase"
				>
					<div className="image-card main-card">
						<Image
							src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
							alt="Luxury home interior in Pune"
							fill
							priority
							sizes="(max-width: 768px) 100vw, 50vw"
						/>
					</div>
					<div className="floating-card">
						<span className="floating-label">Trusted by homeowners</span>
						<strong>Residential transformation specialists</strong>
					</div>
				</div>
			</section>

			<section
				className="trusted-strip"
				aria-label="Key benefits"
			>
				{highlights.map((item) => (
					<div key={item} className="trust-item">
						<span className="checkmark">✓</span>
						<p>{item}</p>
					</div>
				))}
			</section>

			<section id="services" className="section">
				<div className="section-heading">
					<p className="eyebrow">Our Services</p>
					<h2>
						Complete home transformation services for modern living
					</h2>
				</div>

				<div className="service-grid">
					{services.map((service) => (
						<article key={service.title} className="service-card">
							<div className="service-image">
								<Image
									src={service.image}
									alt={service.title}
									fill
									sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
								/>
							</div>
							<div className="service-copy">
								<span>{service.label}</span>
								<h3>{service.title}</h3>
								<p>{service.description}</p>
							</div>
						</article>
					))}
				</div>
			</section>

			<section id="about" className="section alt-panel">
				<div className="about-copy">
					<p className="eyebrow">Why homeowners choose us</p>
					<h2>
						Design-led solutions backed by practical execution.
					</h2>
					<p>
						Expert Home Services brings together creative interior expertise,
						reliable workmanship, and a client-first process to deliver spaces
						that balance beauty, comfort, and functionality.
					</p>
					<ul className="feature-list">
						<li>
							Customized solutions for your home, lifestyle, and budget
						</li>
						<li>
							Premium material guidance with durable, long-lasting finishes
						</li>
						<li>
							Experienced craftsmen for carpentry, assembly, repair, and
							renovation projects
						</li>
						<li>
							End-to-end project coordination from concept to delivery
						</li>
					</ul>
				</div>

				<div className="about-visual">
					<Image
						src="https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80"
						alt="Interior renovation project in a modern Pune home"
						fill
						sizes="(max-width: 768px) 100vw, 40vw"
					/>
				</div>
			</section>

			<section id="process" className="section">
				<div className="section-heading narrow">
					<p className="eyebrow">Our Process</p>
					<h2>A smoother journey from idea to finished home</h2>
				</div>

				<div className="process-grid">
					{processSteps.map((step) => (
						<div key={step.number} className="process-card">
							<span>{step.number}</span>
							<h3>{step.title}</h3>
							<p>{step.text}</p>
						</div>
					))}
				</div>
			</section>

			<section className="section area-section">
				<div className="section-heading narrow">
					<p className="eyebrow">Service Area</p>
					<h2>
						Serving homes across Pune and nearby communities
					</h2>
				</div>
				<div
					className="area-grid"
					aria-label="Pune service locations"
				>
					{serviceAreas.map((area) => (
						<span key={area} className="area-tag">
							{area}
						</span>
					))}
				</div>
			</section>

			<section id="contact" className="contact-section">
				<div className="contact-card">
					<div>
						<p className="eyebrow">Get in touch</p>
						<h2>Let’s bring your home vision to life.</h2>
						<p className="contact-text">
							Whether you need a stylish interior upgrade, modular kitchen
							installation, quick furniture repair, or full home renovation, our
							experts are ready to help.
						</p>
					</div>

					<div className="contact-details">
						<div>
							<span>Call us</span>
							<a href="tel:+919404548587">+91 94045 48587</a>
							<a href="tel:+917276395826">+91 72763 95826</a>
						</div>
						<div>
							<span>WhatsApp</span>
							<a
								href="https://wa.me/919404548587"
								target="_blank"
								rel="noreferrer"
							>
								+91 94045 48587
							</a>
							<a
								href="https://wa.me/917276395826"
								target="_blank"
								rel="noreferrer"
							>
								+91 72763 95826
							</a>
						</div>
						<div>
							<span>Email</span>
							<a href="mailto:rammore78@gmail.com">rammore78@gmail.com</a>
						</div>
						<div>
							<span>Address</span>
							<p>
								Office No 2, Old Mundhawa Road, Chandan Nagar, Kharadi, Pune
								411014
							</p>
						</div>
						<div>
							<span>Working Hours</span>
							<p>Mon – Sat: 9:00 AM – 7:00 PM</p>
						</div>
					</div>
				</div>
			</section>
		</main>
	);
}
