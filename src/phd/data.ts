export interface GlossaryItem {
  term: string;
  definition: string;
  example?: string;
}

export interface PublicationItem {
  id: number;
  authors?: string;
  title: string;
  venue: string;
  status: 'Published' | 'Under review' | 'In preparation';
  placeholder?: string;
  note?: string;
}

export interface DatasetItem {
  name: string;
  region: 'USA' | 'Spain' | 'New Zealand' | 'International';
  locationLabel: string;
  role: string;
  details: string;
  mapPin?: 'usa' | 'spain' | 'nz';
}

export interface RoadmapStep {
  period: string;
  title: string;
  summary: string;
  state: 'completed' | 'current' | 'planned';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const GLOSSARY_TERMS: Record<string, GlossaryItem> = {
  'phrase grounding': {
    term: 'Phrase grounding',
    definition:
      'Connecting a medical sentence or phrase in a written report to the exact region it describes on an image.',
    example:
      'Linking "right upper lobe opacity" to the upper part of the patient\'s right lung on a chest X-ray.',
  },
  'annotation-free': {
    term: 'Annotation-free',
    definition:
      'Training an AI model to find locations using only ordinary images and their written reports, without any hand-drawn boxes during training.',
    example:
      'Learning directly from hospital archives of X-rays and reports instead of paying doctors to draw boxes on every scan.',
  },
  'radiology report': {
    term: 'Radiology report',
    definition:
      'The written note a radiologist produces after examining a medical image, describing what is normal and any findings seen.',
    example: '"Small left pleural effusion, no pneumothorax."',
  },
  heatmap: {
    term: 'Heatmap',
    definition:
      'A coloured overlay on top of an image showing where the AI is looking most strongly for a given phrase.',
    example:
      'For "left pleural effusion", the warm orange-red glow should appear at the bottom of the patient\'s left lung.',
  },
  mIoU: {
    term: 'mIoU',
    definition:
      'Mean Intersection over Union: a score measuring how much the AI\'s highlighted area overlaps the doctor\'s reference box, from 0 (no overlap) to 1 (perfect match).',
    example:
      'Moving from 0.324 to 0.387 mIoU means the AI\'s highlighted region aligns much more closely with the doctor\'s box.',
  },
  'vision encoder': {
    term: 'Vision encoder (image reader)',
    definition:
      'The part of an AI system that reads an image by splitting it into a grid of small visual patches and turning each patch into numbers.',
    example:
      'RAD-DINO reads a chest X-ray as a fine 37 × 37 grid of patches rather than a blurry 19 × 19 grid.',
  },
  'language model': {
    term: 'Language model (text reader)',
    definition:
      'The part of an AI system that reads written sentences and represents the meaning of each word and phrase as numbers.',
    example:
      'Bio_ClinicalBERT is a language model adapted to read clinical notes and radiology sentences.',
  },
  'contrastive learning': {
    term: 'Contrastive learning',
    definition:
      'A training method that pulls matching image-and-text pairs closer together and pushes mismatched pairs apart.',
    example:
      'Pulling the image patches of a heart closer to the phrase "enlarged heart" while pushing them away from "pneumothorax".',
  },
  'knowledge graph': {
    term: 'Knowledge graph',
    definition:
      'A structured map of concepts (nodes) linked by labelled relationships (arrows) extracted from text.',
    example:
      'Connecting "pleural effusion" (present) —[located in]→ "left pleural cavity", while marking "pneumothorax" as absent.',
  },
  ontology: {
    term: 'Ontology (UMLS, SNOMED CT, RadLex)',
    definition:
      'A structured medical dictionary and family tree that defines synonyms, parent-child relationships, and anatomical part-whole links.',
    example:
      'Knowing that "pleural fluid" and "effusion" refer to the same concept, and that the left lower lobe is part of the left lung.',
  },
  'active learning': {
    term: 'Active learning',
    definition:
      'A smart training loop where the AI identifies the examples it is most unsure about and asks a human expert to label only those.',
    example:
      'Asking a radiologist to draw boxes on a few hundred uncertain X-rays instead of tens of thousands.',
  },
  generalisation: {
    term: 'Generalisation',
    definition:
      'The ability of an AI model trained at one hospital to stay accurate when tested on scans and reports from a different hospital or country.',
    example:
      'Training on MIMIC-CXR from the USA and evaluating on PadChest-GR from Spain without retraining.',
  },
};

export const GLOSSARY_LIST: GlossaryItem[] = Object.values(GLOSSARY_TERMS);

export interface ChartMilestone {
  label: string;
  shortLabel: string;
  miou: number;
  delta: string;
  isTarget?: boolean;
  isBest?: boolean;
  detail: string;
}

export const PROGRESS_CHART_DATA: ChartMilestone[] = [
  {
    label: 'AFLoc baseline',
    shortLabel: 'AFLoc baseline',
    miou: 0.324,
    delta: 'Baseline',
    detail: 'Reproduced ResNet-50 + ClinicalBERT annotation-free baseline on MS-CXR.',
  },
  {
    label: 'Step 1: clinical knowledge on text side',
    shortLabel: 'Step 1: Text knowledge',
    miou: 0.33,
    delta: '+0.006',
    detail: 'Precise clinical definitions and structured report knowledge (Text2Story @ ECIR 2026).',
  },
  {
    label: 'Step 2: RAD-DINO + knowledge graph (KAF-Ground)',
    shortLabel: 'Step 2: KAF-Ground',
    miou: 0.338,
    delta: '+0.014',
    detail: 'Finer 37 × 37 RAD-DINO visual grid paired with RadGraph entity graphs.',
  },
  {
    label: 'Step 2 + test-time refinements',
    shortLabel: 'Step 2 + Refinements',
    miou: 0.367,
    delta: '+0.043',
    detail: 'KAF-Ground with query pruning and dynamic heatmap sharpening at test time.',
  },
  {
    label: 'Step 3: UMLS ontology knowledge (current best)',
    shortLabel: 'Step 3: UMLS ontology',
    miou: 0.387,
    delta: '+0.063',
    isBest: true,
    detail: 'Current best MS-CXR score by integrating UMLS medical ontology knowledge.',
  },
  {
    label: 'PhD target',
    shortLabel: 'PhD target',
    miou: 0.42,
    delta: 'Goal 0.420+',
    isTarget: true,
    detail: 'Planned thesis benchmark target across ontology-grounded models.',
  },
];

export const DATASETS: DatasetItem[] = [
  {
    name: 'MIMIC-CXR',
    region: 'USA',
    locationLabel: 'USA',
    role: 'Training collection',
    details: 'More than 377,000 chest X-ray images paired with full written radiology reports.',
    mapPin: 'usa',
  },
  {
    name: 'MS-CXR',
    region: 'USA',
    locationLabel: 'USA',
    role: 'Main test benchmark',
    details: '1,162 expert sentence-box pairs spanning 8 chest diseases.',
    mapPin: 'usa',
  },
  {
    name: 'PadChest-GR',
    region: 'Spain',
    locationLabel: 'Spain',
    role: 'Cross-hospital test',
    details: 'Evaluation on an unseen Spanish hospital collection to test generalisation.',
    mapPin: 'spain',
  },
  {
    name: 'CheXpert Plus',
    region: 'USA',
    locationLabel: 'USA (Stanford)',
    role: 'Large paired collection',
    details: 'About 223,000 chest X-ray image-report pairs for broader hospital diversity.',
    mapPin: 'usa',
  },
  {
    name: 'Chest ImaGenome',
    region: 'USA',
    locationLabel: 'USA',
    role: 'Anatomical grounding',
    details: 'Anatomical region boxes directly linked to sentences in radiology reports.',
    mapPin: 'usa',
  },
  {
    name: 'LATTE-CXR',
    region: 'International',
    locationLabel: 'Multi-centre benchmark',
    role: 'Expert box-sentence evaluation',
    details: 'Expert-drawn bounding boxes paired with descriptive radiology sentences.',
  },
  {
    name: 'CANDID-PTX',
    region: 'New Zealand',
    locationLabel: 'New Zealand',
    role: 'Small-finding stress test',
    details: 'Pneumothorax cases paired with written reports, specifically testing small, subtle findings.',
    mapPin: 'nz',
  },
];

export const ROADMAP_STEPS: RoadmapStep[] = [
  {
    period: 'Oct 2023',
    title: 'PhD starts',
    summary: 'Joined FCUP, University of Porto and LIAAD-INESC TEC to work on medical vision-language grounding.',
    state: 'completed',
  },
  {
    period: '2024 to 2025',
    title: 'Foundations & baseline',
    summary: 'Literature review and full reproduction of the AFLoc annotation-free baseline (0.324 mIoU).',
    state: 'completed',
  },
  {
    period: '2026',
    title: 'Core breakthroughs',
    summary:
      'Text2Story @ ECIR 2026 paper published (0.330); KAF-Ground developed (0.338 / 0.367); ECIR 2027 submission; UMLS ontology work (0.387).',
    state: 'current',
  },
  {
    period: 'Apr to May 2027',
    title: 'WU Vienna research visit',
    summary:
      'Tentative two-month visit with Prof. Marta Sabou and Prof. Fajar J. Ekaputra on automatic ontology-grounded knowledge graphs.',
    state: 'planned',
  },
  {
    period: '2027',
    title: 'Hospital generalisation & writing',
    summary: 'Cross-hospital testing, active learning experiments, full article(s), and thesis writing.',
    state: 'planned',
  },
  {
    period: 'Oct 2027',
    title: 'Thesis submission',
    summary: 'Planned submission of the PhD thesis at the Faculty of Sciences, University of Porto.',
    state: 'planned',
  },
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: 1,
    authors: 'T. A. Munna, N. Guimarães, A. Jorge',
    title:
      'Narrative-Aware Domain Knowledge Integration for Annotation-Free Medical Image Localisation',
    venue:
      'Text2Story 2026, Ninth Workshop on Narrative Extraction From Texts, at ECIR 2026',
    status: 'Published',
    placeholder: '[PLACEHOLDER: link]',
  },
  {
    id: 2,
    title: 'Knowledge Graph-Guided Annotation-Free Phrase Grounding in Chest X-Ray Images',
    venue: 'ECIR 2027 (short paper)',
    status: 'Under review',
  },
  {
    id: 3,
    title: 'UMLS ontology-enhanced grounding article',
    venue: 'Journal or conference article being prepared with supervisors',
    status: 'In preparation',
    placeholder: '[PLACEHOLDER: title]',
  },
  {
    id: 4,
    authors:
      'Co-author: N. Guimarães, T. A. Munna, A. L. Fernandes, A. Mendes, L. Santa-Marinha, et al.',
    title:
      'NER Models for Portuguese Emergency Room Notes: Extracting Diagnoses, Medication Allergies, and Usual Medications',
    venue: 'EPIA 2026, Madeira, Portugal',
    status: 'Published',
    placeholder: '[PLACEHOLDER: link]',
  },
  {
    id: 5,
    title:
      'Survey on clinical narratives in NLP (foundation models, clinical LLMs, vision-language models, retrieval-augmented generation)',
    venue: '387 papers reviewed, PRISMA protocol',
    status: 'In preparation',
    placeholder: '[PLACEHOLDER: title and venue]',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Will this replace radiologists?',
    answer:
      'No. The aim is to help doctors check AI decisions by showing the visual evidence on the X-ray for each finding described in words.',
  },
  {
    question: 'Why chest X-rays?',
    answer:
      'They are the most common imaging test in the world and routinely come with written radiology reports, so hospitals have large collections of paired images and text.',
  },
  {
    question: 'Is patient data safe?',
    answer:
      'Yes. All datasets used in this PhD are public research collections that have been de-identified and are accessed strictly under their official research licences. Every X-ray shown on this page is a stylised illustration, not a real patient.',
  },
  {
    question: 'What is new in your work?',
    answer:
      'Combining a much sharper chest X-ray image reader (RAD-DINO) with structured medical knowledge—knowledge graphs and medical ontologies—so the AI learns where findings belong without needing hand-drawn boxes.',
  },
];

export const TECHNICAL_BULLETS: { label: string; text: string }[] = [
  {
    label: 'Task',
    text: 'Annotation-free phrase grounding on chest X-rays; train on MIMIC-CXR image-report pairs only; evaluate on MS-CXR (1,162 pairs, 8 pathologies) with mIoU (category-weighted, thresholds 0.1 to 0.5); zero-shot cross-dataset test on PadChest-GR.',
  },
  {
    label: 'Baseline',
    text: 'AFLoc (ResNet-50 + ClinicalBERT), multi-level contrastive learning: word level with shallow local features, sentence level with deep local features, report level with the global image feature. Reproduced at 0.324 mIoU.',
  },
  {
    label: 'Diagnosed bottleneck',
    text: 'ResNet-50 layer-3 features form a 19 × 19 grid with 95.8% receptive-field overlap between neighbouring cells, which limits spatial discriminability.',
  },
  {
    label: 'KAF-Ground',
    text: 'Frozen RAD-DINO ViT-B/14 (518 × 518 input, 37 × 37 patch grid) + fine-tuned Bio_ClinicalBERT + RadGraph entity graph encoded with a graph attention network (GAT), plus a subgraph-grounding contrastive loss that aligns graph entities with image patches. Inference refinements: query pruning (RQP) and dynamic heatmap sharpening (DHS). MS-CXR 0.338 → 0.367; PadChest-GR 0.289 → 0.308. Statistics: paired t-tests, Wilcoxon, bootstrap confidence intervals, Benjamini-Hochberg correction.',
  },
  {
    label: 'Honest finding',
    text: 'Most of the gain so far comes from the image encoder; switching only the graph loss on/off changes mIoU by about 0.003, which motivates ontology-grounded graphs. Hardest class: pneumothorax (0.175 mIoU).',
  },
  {
    label: 'Current',
    text: 'UMLS ontology knowledge on the text side, best 0.387 mIoU on MS-CXR.',
  },
  {
    label: 'Planned',
    text: 'Ontology-linked report graphs (UMLS / SNOMED CT / RadLex, SapBERT concept linking, negation handling, anatomical hierarchy, laterality-swapped negatives), SHACL-style consistency checks, active learning with a few hundred boxes.',
  },
  {
    label: 'Negative results that shaped the design',
    text: 'BiomedCLIP with a trainable adaptor (0.120 mIoU), aggressive temperature annealing, and a graph-fusion design that collapsed similarity maps.',
  },
  {
    label: 'Framework',
    text: 'PyTorch, PyTorch Lightning, Weights & Biases.',
  },
];
