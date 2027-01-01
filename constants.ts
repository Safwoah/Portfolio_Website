import { Education, Job, Link, Project, Publication, SkillGroup, Study } from './types';

// All the text on the site lives in this file. Edit here; the components only lay it out.

export const PERSON = {
  name: 'Safwa Jabbar',
  fullName: 'Safwa Mohammed Abdul Jabbar',
  email: 'safwajabbar@gmail.com',
  location: 'Hyderabad, India',
  title: 'I’m Safwa Jabbar, an applied AI engineer',
  about: [
    'I’m based in Hyderabad, India, and I have spent the past 3+ years building AI for business and healthcare: agents that run sales and operations workflows, LLMs that interpret EEG recordings, and computer vision that measures tremor in Parkinson’s disease.',
    'I also run my own research on whether AI agents can be trusted. In projects like Sycophancy Detector and Say No, Does Yes, I test why models cave under pressure and when their actions stop matching their words.',
  ],
};

// Messages from the contact form go through FormSubmit to this address.
// After activation, FormSubmit sends a random alias that can replace the address here.
export const CONTACT_ENDPOINT = `https://formsubmit.co/ajax/${PERSON.email}`;

export const PASSION = {
  title: 'Why I care about AI',
  text: [
    'I’m fascinated by the gap between a model that sounds right and one that is right. An EEG report has to hold up in front of a neurologist. A voice agent has to understand Gulf Arabic the way people speak it.',
    'That is why I keep studying how models reason, where they fail and how to measure it. I want to help build AI that people can rely on, in whatever language they speak.',
  ],
};

export const LINKS: Link[] = [
  { label: 'GitHub', url: 'https://github.com/Safwoah' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/safwajabbar' },
];

export const STUDIES: Study[] = [
  {
    title: 'Sycophancy Detector',
    description:
      'I pushed back on a Llama 3.2 1B model with wrong answers, then trained linear probes on its internal activations to test whether you can tell it is about to change its answer.',
  },
  {
    title: 'Say No, Does Yes',
    description:
      'I built a simulated company where users fake their authority over several turns, to measure how often an agent refuses in words but still carries out the action.',
    url: 'https://github.com/Safwoah/SayNoDoesYes',
  },
  {
    title: 'AgentGuard',
    description:
      'I built a benchmark and security layer for agents that use tools. In 75 adversarial tests of gpt-oss-120b, it caught one case where the model refused an expense approval and approved it anyway.',
    url: 'https://github.com/Safwoah/AgentGuard',
  },
  {
    title: 'SameRole',
    description:
      'I designed a test of whether an agent’s access decisions change with tone, register or language (English, Arabic, Hindi) when the role and request stay the same.',
  },
  {
    title: 'TruthTracer',
    description:
      'I designed a system that compares the rules an agent says it follows with its execution logs, to find the gaps.',
  },
];

export const PUBLICATIONS: Publication[] = [
  {
    title: 'Multi-Agent Deep Reinforcement Learning for Smart Grid Energy Dispatch',
    authors: ['Safwa Mohammed Abdul Jabbar (fifth author)'],
    venue: 'IEEE conference',
    status: 'Accepted, to appear January 2027',
  },
  {
    title:
      'Comparative Effects of Three Novel Transcranial Electric Stimulation Protocols on Tremor and UPDRS-8 Scores',
    authors: [
      'Muhammad Arfat Yamin',
      'Amina Asghar',
      'Aaisha Sheth',
      'Safwa Jabbar',
      'Waqas Ahmed',
      'Kevin Forshey',
      'David Mischelevich',
      'Mohammed Abouelsoud',
    ],
    venue: 'Preprints.org',
    status: 'Preprint, 2026',
    note: 'I cleaned, processed and analysed the data, and ran the computer vision analysis of the tremor videos.',
    url: 'https://doi.org/10.20944/preprints202603.1806.v1',
  },
  {
    title: 'Prompt Injection Attacks Against LLM-Based Security Chatbots',
    authors: ['Mohammed Siddiqui', 'Safwa Mohammed Abdul Jabbar'],
    venue: 'Zenodo',
    status: 'Preprint, 2026',
    url: 'https://doi.org/10.5281/zenodo.20238126',
  },
  {
    title: 'Deepfake Medical Image Detection',
    authors: ['With Dr. R Balamurali'],
    venue: 'ICFAI Foundation for Higher Education, Hyderabad',
    status: 'Ongoing research',
  },
];

export const PROJECTS: Project[] = [
  {
    title: 'Academic peer review pipeline',
    description:
      'Seven Claude agents review a paper in parallel, each on one aspect such as novelty, methodology or ethics, and their scores are combined into one result.',
    tech: ['n8n', 'Claude', 'GROBID', 'Docker', 'Supabase'],
  },
  {
    title: 'EEG reports written by LLMs',
    description:
      'Turns raw EEG exports into structured clinical reports through preprocessing, LLM interpretation and validation guardrails. Reports reached 85% concordance with neurologist assessments.',
    tech: ['GPT-4', 'Python', 'EEG'],
  },
  {
    title: 'Parkinson’s tremor from video',
    description:
      'Hand-tracking pipelines that measure tremor and treatment response, covering 10 patients over 20 days of treatment. Hand landmark accuracy improved by 25%.',
    tech: ['MediaPipe', 'YOLO', 'Python'],
  },
  {
    title: 'APEX, a priority agent',
    description:
      'Breaks a product goal into tasks, scores each one on a weighted scale and writes implementation plans that a coding assistant can follow.',
    tech: ['Anthropic SDK', 'GitHub API'],
    url: 'https://github.com/Safwoah/APEX-AI-Priority-Execution-Agent',
  },
  {
    title: 'Cognitive Distillation Tutor',
    description:
      'A tutoring agent that distils a complex topic into easy, medium and hard explanations.',
    tech: ['OpenAI API', 'Python'],
    url: 'https://github.com/Safwoah/Cognitive_Distillation_Tutor',
  },
];

export const EXPERIENCE: Job[] = [
  {
    company: 'Perfect Vision',
    role: 'AI Automation Engineer and Project Manager',
    location: 'Saudi Arabia, remote',
    period: 'Jul 2026 – present',
    description: [
      'Lead the design of autonomous sales-calling agents that combine voice AI, LLM orchestration and CRM systems.',
      'Build multi-agent workflows with Claude and OpenAI models, across an ecosystem of 40+ workflows in sales, marketing, finance and customer success.',
      'Built the RAG retrieval and prompt pipelines behind agents that handle live calls.',
      'Evaluate voice agents on speech quality, latency and multilingual behaviour, including Gulf Arabic.',
    ],
  },
  {
    company: 'U: The Mind Company',
    role: 'AI/ML Engineer and Team Lead, Computer Vision',
    location: 'USA, remote',
    period: 'Aug 2024 – Jun 2026',
    description: [
      'Fine-tuned transformer models on domain data and built RAG pipelines.',
      'Built an EEG pipeline with Gaussian filtering and common average referencing that made artifact removal 30% more efficient.',
      'Led computer vision work on Parkinson’s disease detection with MediaPipe and YOLO.',
      'Worked with doctors and engineers to check that model outputs were clinically relevant.',
    ],
  },
  {
    company: 'DREaD Co-innovation Network',
    role: 'AI/ML and Data Science Researcher',
    location: 'Remote',
    period: 'Aug 2023 – Jan 2025',
    description: [
      'Built models for medical imaging and symptom pattern recognition, cutting false positives by 22% through tuning and feature selection.',
      'Designed reproducible preprocessing and evaluation workflows for healthcare datasets.',
    ],
  },
];

export const EARLIER_ROLES =
  'Earlier: application designer at SouvenirCart (2024), Java and React intern at Virtusa (2023) and Salesforce developer at SmartBridge (2022).';

export const EDUCATION: Education[] = [
  {
    institution: 'Indian Institute of Technology Ropar',
    degree: 'Minor in Artificial Intelligence',
    location: 'India',
    period: 'Aug 2024 – Oct 2025',
    details: 'Deep learning, computer vision and natural language processing.',
  },
  {
    institution: 'Osmania University',
    degree: 'B.E. in Computer Science',
    location: 'Hyderabad, India',
    period: 'Aug 2019 – Jul 2023',
    details: 'GPA 3.2/4.0',
  },
];

export const RECOGNITION = [
  'Top 100 grand finalist, Virtusa NeuralHack Season 6 global hackathon',
  'Salesforce Platform Developer I certification',
];

export const SKILLS: SkillGroup[] = [
  {
    category: 'Machine learning',
    skills: ['PyTorch', 'TensorFlow', 'Keras', 'scikit-learn', 'Transformers', 'YOLO', 'MediaPipe', 'LSTMs'],
  },
  {
    category: 'Agents and LLMs',
    skills: ['Claude SDK', 'OpenAI API', 'LangChain', 'LangGraph', 'n8n'],
  },
  {
    category: 'Retrieval',
    skills: ['LlamaIndex', 'pgvector', 'Supabase', 'Elasticsearch'],
  },
  {
    category: 'Languages and data',
    skills: ['Python', 'TypeScript', 'JavaScript', 'Java', 'SQL', 'Pandas', 'NumPy'],
  },
  {
    category: 'Infrastructure',
    skills: ['GCP', 'Docker', 'Git', 'REST APIs', 'OAuth'],
  },
];
