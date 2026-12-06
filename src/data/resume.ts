export interface Role {
  title?: string;
  period?: string;
  highlights: string[];
}

export interface Position {
  company: string;
  location?: string;
  roles: Role[];
}

export const resume = {
  headline: 'Design Thinker | Software Engineer | Product Manager',

  summary:
    'Design engineer and product leader with 15+ years of experience taking products from concept to scaled production. Skilled in rapid prototyping, synthesizing product requirements and user feedback, and driving alignment across design, product, and engineering.',

  skills: [
    {
      label: 'Design',
      items: ['Figma', 'Adobe (Photoshop, Illustrator, InDesign)', 'pencil and dot-grid paper'],
    },
    {
      label: 'Front-end',
      items: ['Javascript', 'Typescript', 'React', 'React Native', 'Vue', 'HTML', 'CSS'],
    },
    {
      label: 'Platform',
      items: ['Node', 'MongoDB', '*SQL', 'Express', 'Restify', 'Terraform', 'AWS'],
    },
  ],

  experience: [
    {
      company: 'Ivy Energy (Acquired Glow Energy)',
      location: 'San Diego, CA',
      roles: [
        {
          title: 'Staff Software Engineer',
          period: 'October 2024–Present',
          highlights: [
            'Designed, implemented, and migrated the Ivy platform to a double-entry accounting ledger that undergirds financial reporting and customer billing.',
            'Leading initiative to shift from bulk bill generation to an event-driven architecture that will dramatically reduce staff time-per-bill.',
          ],
        },
      ],
    },
    {
      company: 'Glow Energy (Acquired by Ivy Energy)',
      location: 'Los Angeles, CA',
      roles: [
        {
          title: 'Head of Product',
          period: 'September 2023–October 2024 (1 year 2 months)',
          highlights: [
            'Designed and prototyped electric vehicle charging and property management apps for web and mobile in Figma, enabling user testing and iteration prior to development.',
            'Created personas, journey maps, storyboards to define Glow’s relationships and touchpoints with B2B and B2B2C customers.',
            'Led the company’s rebranding initiative (graduated Y Combinator as Moneytree Power).',
          ],
        },
        {
          title: 'Founding Engineer (First hire)',
          period: 'October 2022–September 2023 (1 year)',
          highlights: [
            'Architected and implemented an event-driven platform for energy flow tracking and tenant billing at multi-family properties.',
          ],
        },
      ],
    },
    {
      company: 'Veho',
      location: 'Denver, CO / New York, NY',
      roles: [
        {
          title: 'Staff Product Manager',
          period: 'August 2022–October 2022 (3 months)',
          highlights: [
            'Led feature design and development, and helped set product vision and roadmapping, for fleet routing, route optimization, automated package sortation, and driver mobile app.',
          ],
        },
        {
          title: 'Senior Product Manager',
          period: 'December 2021–August 2022 (9 months)',
          highlights: [
            'Gathered requirements and designed user interfaces for automated warehouse package sortation system, driver mobile app, and internal web apps.',
            'Defined client technical onboarding flows in collaboration with design and engineering.',
          ],
        },
        {
          title: 'Founding Software Engineer (First hire)',
          period: 'December 2018–December 2021 (3 years 1 month)',
          highlights: [
            'Core contributor to platform and applications that scaled Veho to 125,000 weekly deliveries and 1000+ employees.',
            'Designed and implemented features for React/React Native applications used by customers, drivers, and warehouse staff.',
            'Migrated platform modules from monolith to serverless architecture in AWS.',
          ],
        },
      ],
    },
    {
      company: 'Stedi',
      location: 'Boulder, CO',
      roles: [
        {
          title: 'Lead Front-end Engineer (First hire)',
          period: '2017–2018',
          highlights: [
            'Designed and built web application to visualize, debug, and populate well-formed EDI flows.',
          ],
        },
      ],
    },
    {
      company: 'OneMove',
      location: 'Chicago, IL',
      roles: [
        {
          title: 'Co-founder, Software Engineer',
          period: '2015–2017',
          highlights: [
            'Contributed to design and development of a B2C freight shipping web app and REST API with a user-friendly web application for real-time booking and pricing.',
          ],
        },
      ],
    },
    {
      company: 'Moveline',
      location: 'New York City, NY / Las Vegas, NV',
      roles: [
        {
          title: 'Software Engineer (First hire)',
          period: '2012–2015',
          highlights: [
            'Designed and implemented features for a consumer relocation platform and web application.',
          ],
        },
      ],
    },
    {
      company: 'Early Career',
      roles: [
        {
          highlights: [
            'Web Publisher, American Heritage Publishing, 2010–2012 (Bethesda, MD)',
            'Congressional Intern, U.S. House of Representatives, 2008 (Washington, DC)',
            'Research Intern, National Conference of State Legislatures, 2006–2007 (Denver, CO)',
          ],
        },
      ],
    },
  ] satisfies Position[],

  education: {
    degree: 'Bachelors in Political Science',
    school: 'University of Colorado at Boulder, 2004-2009',
    honors: ['Summa Cum Laude', 'Phi Beta Kappa', 'Jacob Van Ek Scholars Award'],
  },
};
