import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Choose your flowers',
    description: 'Browse eight blooms and find out what each one has traditionally meant.',
    image: '/images/flowers/rose.webp',
    imageClass: 'step-flower-art',
    imageWidth: 310,
    imageHeight: 220,
  },
  {
    number: '02',
    title: 'Build your arrangement',
    description: 'Set the stem count, choose a wrap, and add a note in your own words.',
    image: '/images/decorative/gallery-bouquet.webp',
    imageClass: 'step-arrangement-art',
    imageWidth: 1536,
    imageHeight: 1024,
  },
  {
    number: '03',
    title: 'Send it anywhere',
    description: 'Share a link. The bouquet and note stay together when it is opened.',
    image: '/images/decorative/botanical-envelope.webp',
    imageClass: 'step-envelope-art',
    imageWidth: 310,
    imageHeight: 220,
  },
];

export function HowItWorks() {
  return (
    <section className="how-section" id="how-it-works" aria-labelledby="how-title">
      <div className="section-heading how-section-heading">
        <div>
          <span className="eyebrow">FROM A FEW FLOWERS TO A SHAREABLE LINK</span>
          <h2 id="how-title">How it <span>works</span></h2>
        </div>
        <p>The flowers and note stay together through the link, ready to open whenever it is shared.</p>
      </div>

      <div className="how-steps">
        {steps.map((step, index) => (
          <article
            className={`how-step ${step.imageClass === 'step-arrangement-art' ? 'has-arrangement-art' : ''}`}
            key={step.number}
          >
            <div
              className={`how-step-art ${step.imageClass === 'step-arrangement-art' ? 'has-arrangement-art' : ''}`}
              aria-hidden="true"
            >
              <Image
                src={step.image}
                alt=""
                width={step.imageWidth}
                height={step.imageHeight}
                className={step.imageClass}
                sizes="(max-width: 700px) 80vw, 440px"
              />
            </div>
            <div className="how-step-heading">
              <span className="step-number">{step.number}</span>
              <h3>{step.title}</h3>
            </div>
            <p>{step.description}</p>
            {index < steps.length - 1 && <ArrowRight className="step-connector" size={24} aria-hidden="true" />}
          </article>
        ))}
      </div>

      <a className="text-link how-link" href="#studio">
        Start an arrangement <ArrowRight size={16} aria-hidden="true" />
      </a>
    </section>
  );
}
