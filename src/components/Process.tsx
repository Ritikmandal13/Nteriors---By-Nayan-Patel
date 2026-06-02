import type { FC } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface ProcessStepData {
  number: string;
  title: string;
  description: string;
}

const steps: ProcessStepData[] = [
  {
    number: 'Step 01',
    title: 'Discovery & Vision',
    description:
      'We begin by understanding your lifestyle, aspirations, and the story you want your space to tell. Every great design starts with deep listening.',
  },
  {
    number: 'Step 02',
    title: 'Concept & Design',
    description:
      'Our designers craft detailed mood boards, 3D visualizations, and material palettes — presenting a comprehensive vision before a single nail is hammered.',
  },
  {
    number: 'Step 03',
    title: 'Curation & Sourcing',
    description:
      'From handpicked Italian marble to bespoke furniture, we source the finest materials from across the globe to bring your vision to life.',
  },
  {
    number: 'Step 04',
    title: 'Execution & Handover',
    description:
      'Our dedicated project team ensures flawless execution with rigorous quality control, delivering your dream space on time and beyond expectations.',
  },
];

const Process: FC = () => {
  const headerRef = useScrollReveal<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section className="process" id="process">
      <div className="container">
        <div className="process-header reveal" ref={headerRef}>
          <div className="section-label">How We Work</div>
          <h2 className="section-title">
            Our <em>Process</em>
          </h2>
          <p className="section-desc">
            A seamless journey from initial concept to stunning reality — 
            every step meticulously planned and beautifully executed.
          </p>
        </div>

        <div className="process-timeline">
          {steps.map((step, index) => (
            <ProcessStep key={index} step={step} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ProcessStep: FC<{ step: ProcessStepData; index: number }> = ({
  step,
  index,
}) => {
  const ref = useScrollReveal<HTMLDivElement>({ delay: index * 150 });

  return (
    <div className="process-step reveal" ref={ref}>
      <div className="process-step-number">{step.number}</div>
      <h3 className="process-step-title">{step.title}</h3>
      <p className="process-step-desc">{step.description}</p>
    </div>
  );
};

export default Process;
