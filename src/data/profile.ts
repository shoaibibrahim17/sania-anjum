import type { ImageMetadata } from 'astro';
import heroImage from '../assets/hero/portfolio-hero.png';
import genomicSculpture from '../assets/3d/In-Silico Genomic Data Sculpture.png';
import octahedralComplex from '../assets/3d/Octahedral Transition-Metal Complex.png';

export type LearningTrack = {
  name: string;
  status: 'planned';
};

export type CapabilitySkill = {
  label: string;
  status: 'verified';
  tone: 'signal' | 'neutral';
};

export type MobileCapabilityChip = {
  label: string;
  ariaLabel: string;
  status: 'verified';
  tone: 'signal' | 'neutral';
};

export type VerifiedCapabilityGroup = {
  index: '01' | '02' | '03';
  desktopLabel: string;
  mobileLabel: string;
  title: string;
  detail: string;
  status: 'verified';
  skills: readonly CapabilitySkill[];
  mobileSkills: readonly MobileCapabilityChip[];
};

export type DevelopingSkill = {
  label: string;
  status: 'in-progress';
};

export type EducationDiscipline = {
  label: string;
  mobileLabel: string;
  tone: 'neutral' | 'chemistry';
  status: 'verified';
};

export type AcademicTraining = {
  index: '01' | '02' | '03';
  title: string;
  detail: string;
  mobileLabel: string;
  mobileTitle: string;
  mobileDetail: string;
};

export type EducationProfile = {
  desktopSectionLabel: string;
  mobileSectionLabel: string;
  title: string;
  titleAccent: string;
  intro: string;
  trainingTitle: string;
  postgraduate: {
    verified: true;
    desktopLabel: string;
    mobileLabel: string;
    degree: string;
    mobileDegree: string;
    institution: string;
    mobileInstitution: string;
    graduationYear: string;
    mobileGraduationYear: string;
    disciplines: readonly EducationDiscipline[];
  };
  undergraduate: {
    desktopLabel: string;
    mobileLabel: string;
    degree: string;
    mobileDegree: string;
    institution: string;
    mobileInstitution: string;
    year: string;
    summary: string;
  };
  training: readonly AcademicTraining[];
  certification: {
    status: 'upcoming';
    label: string;
    note: string;
  };
};

export type AboutPrinciple = {
  index: '01' | '02' | '03';
  label: string;
  mobileLabel: string;
  title: string;
  mobileTitle: string;
  detail: string;
};

export type TargetRole = {
  label: string;
  tone: 'ai' | 'chemistry' | 'neutral';
  ariaLabel?: string;
};

export type TargetRoleTrack = {
  index: '01' | '02' | '03';
  label: string;
  mobileLabel: string;
  statusLabel: string;
  signal: 'ai' | 'chemistry' | 'neutral';
  roles: readonly TargetRole[];
  mobileRoles?: readonly TargetRole[];
  note?: string;
};

export type AboutRolesProfile = {
  sectionLabel: string;
  titleLead: string;
  titleAccent: string;
  availabilitySubtitle: string;
  narrative: readonly [string, string];
  mobileNarrative: string;
  principles: readonly AboutPrinciple[];
  availabilityNote: string;
  rolesTitle: string;
  rolesStatus: string;
  tracks: readonly TargetRoleTrack[];
};

export type ContactProfile = {
  sectionLabel: string;
  mobileSectionLabel: string;
  availability: string;
  availabilityPill: string;
  titleLead: string;
  titleAccent: string;
  titleEnd: string;
  summary: string;
  location: string;
  detailLabel: string;
  email: string;
  emailHref: string;
  emailLabel: string;
  emailActionLabel: string;
  copyEmailLabel: string;
  copySuccess: string;
  copyError: string;
  linkedinUrl: string;
  linkedinLabel: string;
  linkedinDisplay: string;
  linkedinActionLabel: string;
  linkedinRowLabel: string;
  footerLinks: readonly { label: string; href: string }[];
  topLabel: string;
  copyright: string;
};

export type CapabilitiesProfile = {
  desktopSectionLabel: string;
  mobileSectionLabel: string;
  desktopTitle: string;
  mobileTitle: string;
  titleAccent: string;
  legend: {
    verified: string;
    learning: string;
  };
  verifiedFoundation: {
    status: 'verified';
    desktopTitle: string;
    mobileTitle: string;
    pill: string;
    groups: readonly VerifiedCapabilityGroup[];
  };
  developing: {
    status: 'in-progress';
    title: string;
    pill: string;
    transparencyNote: string;
    skills: readonly DevelopingSkill[];
    plannedTracksLabel: string;
    plannedTracksIntro: string;
  };
};

export type ResearchMetadata = {
  label: string;
  value: string;
  detail: string;
  valueTone?: 'chemistry' | 'ai' | 'default';
};

export type ResearchStudy = {
  id: 'transition-metal' | 'genomic-data';
  theme: 'chemistry' | 'genomic';
  studyLabel: string;
  desktopTags: readonly string[];
  mobileTag: string;
  desktopTitle: string;
  mobileTitleLines: readonly [string, string];
  desktopSummary: string;
  mobileSummary: string;
  desktopMetadata: readonly ResearchMetadata[];
  mobileMetadata: readonly ResearchMetadata[];
  process: string;
  figureLabel: string;
  figureCaption: string;
  image: ImageMetadata;
  imageAlt: string;
};

export const researchPlaceholders = {
  techniques: '[Add verified techniques]',
  keyOutcome: '[Add key outcome]',
  tools: '[Add verified tools]',
  findings: '[Add verified findings]',
} as const;

export type Profile = {
  name: string;
  email: string;
  linkedIn: string;
  degree: string;
  seoDescription: string;
  heroImage: ImageMetadata;
  hero: {
    availabilityDesktop: string;
    availabilityMobile: string;
    availabilityHybrid: string;
    headline: readonly [string, string, string];
    bioDesktop: string;
    bioMobile: string;
    primaryAction: string;
    secondaryAction: string;
    focusAreas: readonly {
      label: string;
      tone: 'chemistry' | 'ai';
    }[];
  };
  navigation: readonly {
    label: string;
    href: string;
  }[];
  research: {
    sectionLabel: string;
    titleLead: string;
    titleAccent: string;
    titleEnd: string;
    intro: string;
    studies: readonly ResearchStudy[];
  };
  education: EducationProfile;
  aboutRoles: AboutRolesProfile;
  contact: ContactProfile;
  capabilities: CapabilitiesProfile;
  learningTracks: readonly LearningTrack[];
  placeholders: {
    graduationYear: string;
    instruments: string;
    findings: string;
    undergraduateInstitution: string;
    undergraduateMobileInstitution: string;
    research: typeof researchPlaceholders;
  };
};

const educationPlaceholders = {
  postgraduateGraduationYear: '[Add Graduation Year]',
  postgraduateMobileGraduationYear: '[Add Year]',
  undergraduateInstitution: '[Add College / University Name]',
  undergraduateMobileInstitution: '[Add College / University]',
} as const;

const contactDetails = {
  email: 'saniaa1230@gmail.com',
  emailHref: 'mailto:saniaa1230@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/sania-anjum',
  linkedinLabel: 'linkedin.com/in/sania-anjum-408811397',
} as const;

export const profile: Profile = {
  name: 'Sania Anjum',
  email: contactDetails.email,
  linkedIn: contactDetails.linkedinUrl,
  degree: 'M.Sc. Chemistry',
  seoDescription:
    'M.Sc. Chemistry graduate exploring scientific research, AI evaluation, and data quality.',
  heroImage,
  hero: {
    availabilityDesktop: 'Open to remote opportunities',
    availabilityMobile: 'Open to remote',
    availabilityHybrid: 'Open to Hybrid and on-site roles',
    headline: ['Bridging chemistry', 'research with', 'AI & data clarity'],
    bioDesktop:
      "Hi, I'm Sania Anjum — an M.Sc. Chemistry graduate applying analytical research and in-silico data interpretation to AI evaluation, data validation, and scientific subject-matter work.",
    bioMobile:
      "Hi, I'm Sania Anjum — M.Sc. Chemistry graduate focused on scientific & AI data quality.",
    primaryAction: 'View Research',
    secondaryAction: "Let's Talk",
    focusAreas: [
      { label: 'M.Sc. Chemistry', tone: 'chemistry' },
      { label: 'Scientific Research', tone: 'chemistry' },
      { label: 'AI & Data · In Progress', tone: 'ai' },
    ],
  },
  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Research', href: '#research' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ],
  research: {
    sectionLabel: '02 / RESEARCH & CASE STUDIES',
    titleLead: 'Selected',
    titleAccent: 'Scientific',
    titleEnd: 'Work',
    intro:
      'Postgraduate laboratory research and in-silico genomic analysis structured by methodology and data.',
    studies: [
      {
        id: 'transition-metal',
        theme: 'chemistry',
        studyLabel: 'STUDY 01',
        desktopTags: ['INORGANIC CHEMISTRY', 'ANALYTICAL TECHNIQUES'],
        mobileTag: '01 · CHEMISTRY LAB',
        desktopTitle:
          'Synthesis & characterization of transition-metal complexes',
        mobileTitleLines: ['Transition-metal complexes:', 'Synthesis & analysis'],
        desktopSummary:
          'Laboratory synthesis of transition-metal complexes followed by systematic analytical characterization, scientific data interpretation, and structured research documentation.',
        mobileSummary:
          'Transition-metal complex synthesis, analytical characterization, and structured research documentation.',
        desktopMetadata: [
          {
            label: 'METHODOLOGY',
            value: 'Experimental Synthesis',
            detail: '& Lab Documentation',
          },
          {
            label: 'INSTRUMENTS / METHODS',
            value: researchPlaceholders.techniques,
            detail: 'Analytical characterization',
            valueTone: 'chemistry',
          },
          {
            label: 'VERIFIED FINDINGS',
            value: researchPlaceholders.keyOutcome,
            detail: 'Postgraduate research',
            valueTone: 'chemistry',
          },
        ],
        mobileMetadata: [
          {
            label: 'TECHNIQUES',
            value: researchPlaceholders.techniques,
            detail: 'Analytical lab work',
            valueTone: 'chemistry',
          },
          {
            label: 'KEY OUTCOME',
            value: researchPlaceholders.keyOutcome,
            detail: 'M.Sc. research',
            valueTone: 'chemistry',
          },
        ],
        process: 'SYNTHESIS → CHARACTERIZATION → DOCUMENTATION',
        figureLabel: 'FIG. 02A · COORDINATION GEOMETRY',
        figureCaption: 'SYNTHESIS → ANALYSIS → INTERPRETATION',
        image: octahedralComplex,
        imageAlt: 'Three-dimensional octahedral transition-metal complex model',
      },
      {
        id: 'genomic-data',
        theme: 'genomic',
        studyLabel: 'STUDY 02',
        desktopTags: ['IN-SILICO GENOMICS', 'BIOMARKER ANALYSIS'],
        mobileTag: '02 · IN-SILICO GENOMICS',
        desktopTitle: 'In-silico analysis of high-throughput genomic data',
        mobileTitleLines: ['High-throughput genomic', 'Data & biomarker study'],
        desktopSummary:
          'Computational exploration of high-throughput genomic datasets to investigate potential biomarkers and therapeutic targets through rigorous data interpretation.',
        mobileSummary:
          'In-silico exploration of high-throughput genomic data for potential biomarkers and therapeutic targets.',
        desktopMetadata: [
          {
            label: 'OBJECTIVE',
            value: 'Biomarkers & Targets',
            detail: 'Therapeutic investigation',
          },
          {
            label: 'BRIDGE TO AI / DATA',
            value: 'Data Interpretation',
            detail: 'Pattern & quality review',
            valueTone: 'ai',
          },
          {
            label: 'TOOLS & OUTCOME',
            value: researchPlaceholders.tools,
            detail: researchPlaceholders.findings,
            valueTone: 'chemistry',
          },
        ],
        mobileMetadata: [
          {
            label: 'FOCUS AREA',
            value: 'Biomarkers & Targets',
            detail: 'Data interpretation',
          },
          {
            label: 'TOOLS & RESULTS',
            value: researchPlaceholders.tools,
            detail: researchPlaceholders.findings,
            valueTone: 'chemistry',
          },
        ],
        process: 'DATASETS → IN-SILICO SCREENING → BIOMARKERS',
        figureLabel: 'FIG. 02B · GENOMIC DATA SCULPTURE',
        figureCaption: 'DATASETS → IN-SILICO SCREENING → BIOMARKERS',
        image: genomicSculpture,
        imageAlt: 'Blue and teal in-silico genomic data landscape visualization',
      },
    ],
  },
  education: {
    desktopSectionLabel: '04 / EDUCATION & ACADEMIC TRAINING',
    mobileSectionLabel: '04 / EDUCATION & TRAINING',
    title: 'Academic',
    titleAccent: 'Foundation',
    intro:
      'Formal postgraduate chemistry training backed by laboratory rigor and structured research methodology.',
    trainingTitle: 'Core Postgraduate Training',
    postgraduate: {
      verified: true,
      desktopLabel: 'POSTGRADUATE DEGREE',
      mobileLabel: 'POSTGRADUATE',
      degree: 'Master of Science (M.Sc.) in Chemistry',
      mobileDegree: 'M.Sc. in Chemistry',
      institution: 'VCIWU University',
      mobileInstitution: 'VCIWU University',
      graduationYear: educationPlaceholders.postgraduateGraduationYear,
      mobileGraduationYear: educationPlaceholders.postgraduateMobileGraduationYear,
      disciplines: [
        { label: 'Organic Chemistry', mobileLabel: 'Organic', tone: 'neutral', status: 'verified' },
        { label: 'Inorganic Chemistry', mobileLabel: 'Inorganic', tone: 'neutral', status: 'verified' },
        { label: 'Physical Chemistry', mobileLabel: 'Physical', tone: 'neutral', status: 'verified' },
        {
          label: 'Analytical Chemistry',
          mobileLabel: 'Analytical',
          tone: 'chemistry',
          status: 'verified',
        },
      ],
    },
    undergraduate: {
      desktopLabel: 'UNDERGRADUATE DEGREE',
      mobileLabel: 'UNDERGRADUATE',
      degree: 'BiPC',
      mobileDegree: 'BiPC',
      institution: educationPlaceholders.undergraduateInstitution,
      mobileInstitution: educationPlaceholders.undergraduateMobileInstitution,
      year: '2024',
      summary:
        'Foundational coursework in chemical sciences, laboratory experimentation, and scientific reporting.',
    },
    training: [
      {
        index: '01',
        title: 'Laboratory & Instrumental Analysis',
        detail: 'Experimental benchwork & characterization',
        mobileLabel: '01 · LAB',
        mobileTitle: 'Instrumental',
        mobileDetail: '& Lab Practice',
      },
      {
        index: '02',
        title: 'Research Methodology & Data Review',
        detail: 'Structured study design & data interpretation',
        mobileLabel: '02 · RESEARCH',
        mobileTitle: 'Methodology',
        mobileDetail: '& Data Review',
      },
      {
        index: '03',
        title: 'Scientific Documentation & Presentation',
        detail: 'Clear technical reporting & academic synthesis',
        mobileLabel: '03 · WRITING',
        mobileTitle: 'Scientific',
        mobileDetail: 'Documentation',
      },
    ],
    certification: {
      status: 'upcoming',
      label: 'CERTIFICATIONS · UPCOMING',
      note:
        'Planned AI & data credentials will be published only after official completion and verification.',
    },
  },
  aboutRoles: {
    sectionLabel: '05 / ABOUT & TARGET ROLES',
    titleLead: 'Why a Chemist in',
    titleAccent: 'AI & Data?',
    availabilitySubtitle:
      'Open to remote global teams, scientific evaluation projects, and structured data quality environments.',
    narrative: [
      'Training in M.Sc. Chemistry builds a specific analytical habit: reading dense technical material carefully, detecting subtle inconsistencies in experimental data, and documenting every conclusion with verifiable evidence.',
      'As I develop my skills across AI evaluation and structured data workflows, I bring that same scientific discipline to reviewing model outputs, validating domain accuracy, and supporting remote research and operations teams.',
    ],
    mobileNarrative:
      'M.Sc. Chemistry trained me to examine dense technical material, spot subtle data inconsistencies, and document findings accurately. I now apply that scientific discipline to AI evaluation, data validation, and remote teams.',
    principles: [
      {
        index: '01',
        label: 'ACCURACY',
        mobileLabel: 'ACCURACY',
        title: 'Domain Verification',
        mobileTitle: 'Domain Checks',
        detail: 'Fact-checking science',
      },
      {
        index: '02',
        label: 'PRECISION',
        mobileLabel: 'QUALITY',
        title: 'Error Detection',
        mobileTitle: 'Error Detection',
        detail: 'Spotting subtle gaps',
      },
      {
        index: '03',
        label: 'CLARITY',
        mobileLabel: 'CLARITY',
        title: 'Structured Notes',
        mobileTitle: 'Clear Reporting',
        detail: 'Clear documentation',
      },
    ],
    availabilityNote: 'REMOTE-FIRST · ASYNC READY · IMMEDIATE AVAILABILITY',
    rolesTitle: 'Target Roles & Focus Areas',
    rolesStatus: 'OPEN TO REMOTE',
    tracks: [
      {
        index: '01',
        label: 'AI EVALUATION & DATA QUALITY',
        mobileLabel: '01 · AI EVALUATION & DATA',
        statusLabel: 'PRIMARY FOCUS',
        signal: 'ai',
        roles: [
          { label: 'AI Chemistry Evaluator', tone: 'ai' },
          { label: 'AI Trainer (Science)', tone: 'ai' },
          { label: 'AI Response Evaluation', tone: 'neutral' },
          { label: 'Data Annotation', tone: 'neutral' },
          { label: 'Data Validation', tone: 'neutral' },
          { label: 'Data Quality', tone: 'neutral' },
          { label: 'Scientific Data', tone: 'neutral' },
        ],
      },
      {
        index: '02',
        label: 'CHEMISTRY & SCIENTIFIC SME',
        mobileLabel: '02 · CHEMISTRY & SCIENCE SME',
        statusLabel: 'VERIFIED DOMAIN',
        signal: 'chemistry',
        roles: [
          { label: 'Chemistry SME', tone: 'chemistry' },
          { label: 'Scientific Content Reviewer', tone: 'chemistry' },
          { label: 'Scientific Data Reviewer', tone: 'neutral' },
          { label: 'Research / Data Assistant', tone: 'neutral' },
          { label: 'Chemical & Pharma Data Roles', tone: 'neutral' },
        ],
      },
      {
        index: '03',
        label: 'REMOTE RESEARCH & OPERATIONS',
        mobileLabel: '03 · REMOTE RESEARCH & OPS',
        statusLabel: 'FLEXIBLE REMOTE',
        signal: 'neutral',
        roles: [
          { label: 'Data Verification', tone: 'neutral' },
          { label: 'Content Review', tone: 'neutral' },
          { label: 'Operations Assistant', tone: 'neutral' },
          { label: 'Non-Voice Support', tone: 'neutral' },
        ],
        mobileRoles: [
          { label: 'Data Verification', tone: 'neutral' },
          { label: 'Content Review', tone: 'neutral' },
          {
            label: 'Ops & Support',
            ariaLabel: 'Operations Assistant and Non-Voice Support',
            tone: 'neutral',
          },
        ],
        note:
          'Also open to structured data processing, virtual research assistance & back-office roles.',
      },
    ],
  },
  contact: {
    sectionLabel: '06 / CONTACT & AVAILABILITY',
    mobileSectionLabel: '06 / CONTACT',
    availability: 'Open to Remote/Hybrid and on-site roles',
    availabilityPill: 'OPEN TO REMOTE',
    titleLead: "Let's connect for remote",
    titleAccent: 'research & AI',
    titleEnd: 'roles.',
    summary:
      'Available for research support, scientific content review, and developing AI and data-quality work.',
    location: 'Bahadurpura, Hyderabad',
    detailLabel: 'DIRECT EMAIL PREFERRED · REMOTE / ASYNC READY',
    ...contactDetails,
    emailLabel: 'DIRECT EMAIL',
    emailActionLabel: 'Send Mail',
    copyEmailLabel: 'Copy email address',
    copySuccess: 'Email address copied.',
    copyError: 'Could not copy the email address. Please select and copy it manually.',
    linkedinDisplay: 'linkedin.com/in/sania-anjum',
    linkedinActionLabel: 'Connect',
    linkedinRowLabel: 'LINKEDIN PROFILE',
    footerLinks: [
      { label: 'Home', href: '#home' },
      { label: 'Research', href: '#research' },
      { label: 'Capabilities', href: '#skills' },
      { label: 'Education', href: '#education' },
      { label: 'About', href: '#about' },
    ],
    topLabel: 'TOP ↑',
    copyright: '© 2026 Sania Anjum',
  },
  capabilities: {
    desktopSectionLabel: '03 / CAPABILITIES & LEARNING JOURNEY',
    mobileSectionLabel: '03 / CAPABILITIES & LEARNING',
    desktopTitle: 'Verified Foundation &',
    mobileTitle: 'Foundation &',
    titleAccent: 'Active Growth',
    legend: {
      verified: 'VERIFIED FOUNDATION',
      learning: 'CURRENTLY LEARNING',
    },
    verifiedFoundation: {
      status: 'verified',
      desktopTitle: 'Established scientific & research qualifications',
      mobileTitle: 'Verified foundation',
      pill: 'VERIFIED',
      groups: [
        {
          index: '01',
          desktopLabel: '01 / CHEMISTRY',
          mobileLabel: '01 · CHEMISTRY CORE',
          title: 'Core disciplines',
          detail: 'M.Sc. lab & theory',
          status: 'verified',
          skills: [
            { label: 'Analytical Chemistry', status: 'verified', tone: 'signal' },
            { label: 'Organic Chemistry', status: 'verified', tone: 'neutral' },
            { label: 'Inorganic Chemistry', status: 'verified', tone: 'neutral' },
            { label: 'Physical Chemistry', status: 'verified', tone: 'neutral' },
            { label: 'Instrumental Analysis', status: 'verified', tone: 'signal' },
            { label: 'Laboratory Techniques', status: 'verified', tone: 'neutral' },
          ],
          mobileSkills: [
            {
              label: 'Analytical',
              ariaLabel: 'Analytical Chemistry',
              status: 'verified',
              tone: 'signal',
            },
            {
              label: 'Organic',
              ariaLabel: 'Organic Chemistry',
              status: 'verified',
              tone: 'neutral',
            },
            {
              label: 'Inorganic',
              ariaLabel: 'Inorganic Chemistry',
              status: 'verified',
              tone: 'neutral',
            },
            {
              label: 'Physical',
              ariaLabel: 'Physical Chemistry',
              status: 'verified',
              tone: 'neutral',
            },
            {
              label: 'Instrumental Analysis',
              ariaLabel: 'Instrumental Analysis',
              status: 'verified',
              tone: 'signal',
            },
            {
              label: 'Laboratory Techniques',
              ariaLabel: 'Laboratory Techniques',
              status: 'verified',
              tone: 'neutral',
            },
          ],
        },
        {
          index: '02',
          desktopLabel: '02 / RESEARCH',
          mobileLabel: '02 · SCIENTIFIC RESEARCH',
          title: 'Analysis & rigor',
          detail: 'Data & documentation',
          status: 'verified',
          skills: [
            { label: 'Scientific Research', status: 'verified', tone: 'neutral' },
            { label: 'Research Methodology', status: 'verified', tone: 'neutral' },
            { label: 'Data Interpretation', status: 'verified', tone: 'signal' },
            { label: 'In-Silico Genomics', status: 'verified', tone: 'signal' },
            { label: 'Scientific Writing', status: 'verified', tone: 'neutral' },
            { label: 'Technical Documentation', status: 'verified', tone: 'neutral' },
          ],
          mobileSkills: [
            {
              label: 'Research Methodology',
              ariaLabel: 'Research Methodology',
              status: 'verified',
              tone: 'neutral',
            },
            {
              label: 'Data Interpretation',
              ariaLabel: 'Data Interpretation',
              status: 'verified',
              tone: 'signal',
            },
            {
              label: 'In-Silico Genomics',
              ariaLabel: 'In-Silico Genomics',
              status: 'verified',
              tone: 'signal',
            },
            {
              label: 'Writing & Docs',
              ariaLabel: 'Scientific Writing and Technical Documentation',
              status: 'verified',
              tone: 'neutral',
            },
          ],
        },
        {
          index: '03',
          desktopLabel: '03 / WORKFLOW',
          mobileLabel: '03 · DIGITAL WORKFLOW',
          title: 'Digital tools',
          detail: 'Remote-ready basics',
          status: 'verified',
          skills: [
            { label: 'Microsoft Excel', status: 'verified', tone: 'neutral' },
            { label: 'Google Sheets', status: 'verified', tone: 'neutral' },
            { label: 'Microsoft Word', status: 'verified', tone: 'neutral' },
            { label: 'Google Docs', status: 'verified', tone: 'neutral' },
            { label: 'Structured Online Research', status: 'verified', tone: 'neutral' },
            { label: 'Scientific Presentation', status: 'verified', tone: 'neutral' },
          ],
          mobileSkills: [
            {
              label: 'Excel & Sheets',
              ariaLabel: 'Microsoft Excel and Google Sheets',
              status: 'verified',
              tone: 'neutral',
            },
            {
              label: 'Word & Docs',
              ariaLabel: 'Microsoft Word and Google Docs',
              status: 'verified',
              tone: 'neutral',
            },
            {
              label: 'Online Research',
              ariaLabel: 'Structured Online Research',
              status: 'verified',
              tone: 'neutral',
            },
            {
              label: 'Presentation',
              ariaLabel: 'Scientific Presentation',
              status: 'verified',
              tone: 'neutral',
            },
          ],
        },
      ],
    },
    developing: {
      status: 'in-progress',
      title: 'AI & data — in development',
      pill: 'IN PROGRESS',
      transparencyNote:
        'Actively studying AI evaluation and data quality workflows to pair with my verified chemistry & research background.',
      skills: [
        { label: 'Generative AI', status: 'in-progress' },
        { label: 'AI Response Evaluation', status: 'in-progress' },
        { label: 'Data Annotation', status: 'in-progress' },
        { label: 'Data Validation', status: 'in-progress' },
        { label: 'Data Quality', status: 'in-progress' },
        { label: 'Data Classification', status: 'in-progress' },
        { label: 'Prompt Evaluation', status: 'in-progress' },
        { label: 'Scientific Data Analysis', status: 'in-progress' },
      ],
      plannedTracksLabel: 'PLANNED LEARNING TRACKS · NOT YET CERTIFIED',
      plannedTracksIntro: 'Self-paced study is planned for these learning platforms:',
    },
  },
  learningTracks: [
    { name: 'Cisco NetAcad', status: 'planned' },
    { name: 'IBM SkillsBuild', status: 'planned' },
    { name: 'Microsoft Learn', status: 'planned' },
    { name: 'NPTEL', status: 'planned' },
    { name: 'HubSpot Academy', status: 'planned' },
  ],
  placeholders: {
    graduationYear: educationPlaceholders.postgraduateGraduationYear,
    instruments: '[Add verified instruments]',
    findings: '[Add verified research findings]',
    undergraduateInstitution: educationPlaceholders.undergraduateInstitution,
    undergraduateMobileInstitution: educationPlaceholders.undergraduateMobileInstitution,
    research: researchPlaceholders,
  },
};
