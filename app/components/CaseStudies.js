import Image from 'next/image';

export const caseStudies = [
  {
    name: 'HBM Partners',
    type: 'Business website',
    url: 'https://hbmpartners.fr/',
    image: '/images/portfolio/hbm-partners.webp',
    alt: 'HBM Partners corporate website',
    platform: 'Next.js',
    description: 'Technical due diligence and capital structuring for energy and critical mineral projects.',
  },
  {
    name: 'Properties.co.uk',
    type: 'Property directory',
    url: 'https://properties.co.uk/',
    image: '/images/portfolio/properties-co-uk.webp',
    alt: 'Properties.co.uk property directory',
    platform: 'Web directory',
    description: 'A UK property directory for agents, advisers and home-moving services, searchable by town, city or postcode.',
  },
  {
    name: 'Cleverbotanics',
    type: 'Online shop',
    url: 'https://cleverbotanics.com/',
    image: '/images/portfolio/clever-botanics.webp',
    alt: 'Cleverbotanics online store',
    platform: 'Shopify',
    description: 'A UK shop for CBD oils, hemp flowers and wellbeing products, with 2,400+ five-star Trustpilot reviews.',
  },
  {
    name: 'Quantime',
    type: 'Content and interactive visualisations',
    url: 'https://quantime.uk/',
    image: '/images/portfolio/quantime.webp',
    alt: 'Quantime website for an interactive physics book',
    platform: 'Next.js',
    description: 'An interactive physics book exploring time, relativity and quantum theory.',
  },
  {
    name: 'Eco Green Cabins',
    type: 'Product site',
    url: 'https://ecogreencabins.com/',
    image: '/images/portfolio/the-ecogreen-cabins.webp',
    alt: 'Eco Green Cabins product website',
    platform: 'Next.js',
    description: 'Non-penetrative solar and battery systems for garden rooms, studios and other outbuildings.',
  },
];

export default function CaseStudies() {
  return (
    <>
      <p className="case-study-intro">Our portfolio spans our own ventures and client work, built with the same care and practical delivery.</p>
      <div className="case-study-grid">
        {caseStudies.map((study) => (
        <a
          className="case-study-card"
          href={study.url}
          key={study.name}
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="case-study-image">
            <Image
              src={study.image}
              alt={study.alt}
              width={800}
              height={450}
              sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
              loading="lazy"
            />
          </div>
          <div className="case-study-content">
            <div className="case-study-top">
              <h3 className="serif">{study.name}</h3>
              <span className="lab">{study.type}</span>
            </div>
            <p className="case-study-description">{study.description}</p>
            <div className="case-study-footer">
              <span className="case-study-platform"><span className="lab">Platform</span>{study.platform}</span>
              {study.status && <span className="case-study-status">{study.status}</span>}
              <span className="case-study-link">Visit site <span aria-hidden="true">↗</span></span>
            </div>
          </div>
        </a>
        ))}
        <a href="/contact" className="case-study-next case-study-next-banner">
          <div className="next-banner-copy">
            <span className="lab">Your project</span>
            <h3 className="serif">Your project next.</h3>
          </div>
          <div className="next-banner-services" aria-hidden="true">
            <span>01 / Build</span><span>02 / Migrate</span><span>03 / Advise</span>
          </div>
          <span className="case-study-link">Start a project <span aria-hidden="true">→</span></span>
        </a>
      </div>
    </>
  );
}
