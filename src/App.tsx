/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';

type PortfolioCategory = 'all' | 'digital-products' | 'web-dev' | 'automation' | 'ai-agents';
type DetailKey =
  | 'web-dev'
  | 'digital-products'
  | 'automation'
  | 'ai-agents'
  | 'valima-suite'
  | 'eqaib'
  | 'smartcart'
  | 'pipeline'
  | 'ai-concierge'
  | 'aida';

interface ChatMessage {
  id: string;
  isUser: boolean;
  text: string;
  richType?: 'welcome' | 'agents' | 'valima' | 'web' | 'automation' | 'pricing' | 'default';
}

interface DetailItem {
  tag: string;
  badge: string;
  accent: 'teal' | 'amber' | 'rose' | 'emerald';
  title: string;
  desc: string;
  includes: string[];
  useCases: string[];
  outcomes: string[];
  requirements: string[];
  serviceOption: string;
  prefillBrief: string;
  waText: string;
  emailSubject: string;
  emailBody: string;
}

const TIMELINE_STEPS = [
  {
    step: '01',
    title: 'Client Reaches Out',
    detail: 'Connect via WhatsApp (+92 308 3020936), email (team.genventures.build@gmail.com), or the project brief form.',
  },
  {
    step: '02',
    title: 'Discovery & Meeting Scheduled',
    detail: 'We align on scope, requirements checklist, target launch date, and exact deliverables.',
  },
  {
    step: '03',
    title: 'Working First Demo Within 24 Hours',
    detail: 'Receive a shareable interactive prototype, visual draft, or live automation/agent flow.',
  },
  {
    step: '04',
    title: 'Refinements & Polish',
    detail: 'Focused feedback rounds, edge-case testing, mobile responsiveness checks, and UI/logic tweaks.',
  },
  {
    step: '05',
    title: 'Final Handoff & Launch',
    detail: 'Complete asset/code delivery, team walkthrough, and smooth go-live support.',
  },
];

const DETAIL_ITEMS: Record<DetailKey, DetailItem> = {
  'web-dev': {
    tag: 'Core Service • Custom Engineering',
    badge: 'TRENDING',
    accent: 'teal',
    title: 'Web Development — Custom Websites & Web Apps',
    desc: 'Bespoke, mobile-first websites, conversion-focused landing pages, EdTech learning hubs, and interactive web applications built with clean modern code for speed, clarity, and effortless conversion.',
    includes: [
      'Custom responsive UI/UX design',
      'Interactive forms, modals & routing',
      'Mobile-first speed & SEO setup',
    ],
    useCases: [
      'Agency & startup flagship sites',
      'Cohort hubs & gated portals',
      'Custom web apps & trackers',
    ],
    outcomes: [
      'Higher visitor-to-inquiry conversions',
      'Interactive demo within 24 hours',
      'Scalable, production-ready codebase',
    ],
    requirements: [
      'Primary project goal (e.g., lead generation, brand showcase, cohort signups, or web app)',
      'Brand assets: logo, color preferences, and key copy/section outline (or rough notes)',
      '1–3 reference links or sites whose layout/vibe you like',
      'Target launch date & key contact channels (WhatsApp number, studio email, social links)',
    ],
    serviceOption: 'Web Development (Custom Website / Web App)',
    prefillBrief: 'Interested in Web Development (Custom Website / Web App). Looking to launch a responsive, high-converting build.',
    waText: 'Hi Maryam, I would like to Request a Web Dev Quote from GenVentures Build.',
    emailSubject: 'Web Development Inquiry — GenVentures Build',
    emailBody: 'Hello Maryam & GenVentures Build Team,\n\nI would like to request a quote for Web Development (Custom Website / Web App).\n\nGoals & Timeline:\n',
  },
  'digital-products': {
    tag: 'Core Service • Interactive & Visual Assets',
    badge: 'IN DEMAND',
    accent: 'amber',
    title: 'Digital Products Creation — Event Suites, Guides & Templates',
    desc: 'Memorable, ready-to-share digital experiences including tactile interactive HTML wedding/Valima invitations, 3D ivory & gold motion video cards, structured technical e-books, and creator template systems.',
    includes: [
      'Interactive HTML5 digital experiences',
      '3D motion video invite cards',
      'Custom Notion, Canva & PDF kits',
    ],
    useCases: [
      'Wedding, Valima & Nikah suites',
      'Technical guides & mini-courses',
      'Creator templates for storefronts',
    ],
    outcomes: [
      'Instant guest RSVP & .ICS saves',
      'Zero-delay global digital sharing',
      'Ready-to-monetize digital assets',
    ],
    requirements: [
      'Product type (Interactive + Video Invitation Suite, E-Book/Guide, or Template System)',
      'Event details or content outline (names, dates, venue/links, or guide chapters)',
      'Preferred aesthetic, theme colors, audio/calligraphy preferences, or brand fonts',
      'Target delivery date and distribution channels (WhatsApp, web link, Gumroad, or Drive)',
    ],
    serviceOption: 'Digital Product (Interactive / 3D Invitation Suite)',
    prefillBrief: 'Interested in commissioning a custom Digital Product (Interactive Invitation Suite / Guide / Template System).',
    waText: 'Hi Maryam, I would like to Commission a Digital Product with GenVentures Build.',
    emailSubject: 'Digital Product Commission — GenVentures Build',
    emailBody: 'Hello Maryam & GenVentures Build Team,\n\nI would like to commission a custom Digital Product.\n\nDetails & Target Date:\n',
  },
  automation: {
    tag: 'Core Service • Zero-Touch Operations',
    badge: 'HOT',
    accent: 'rose',
    title: 'Workflow & AI Automation — Workspace & WhatsApp Pipelines',
    desc: 'End-to-end operational workflows connecting your website forms, Google Sheets, Gmail, Google Drive, and WhatsApp so every inquiry, enrollment, or asset delivery happens automatically in seconds.',
    includes: [
      'Apps Script & webhook triggers',
      'Automated Gmail & Drive delivery',
      'Sheets CRM & WhatsApp routing',
    ],
    useCases: [
      'Zero-touch cohort enrollment flows',
      'Instant digital product fulfillment',
      'Automated form-to-CRM lead logging',
    ],
    outcomes: [
      'Hours saved weekly via automation',
      'Sub-2-second instant lead follow-up',
      'Reliable Workspace-native pipelines',
    ],
    requirements: [
      'Current manual workflow or bottleneck you want automated (step by step)',
      'Tools & channels involved (e.g., Website Form, Google Sheets, Gmail, Drive, WhatsApp)',
      'Sample inputs/outputs (what triggers the flow and what email/message/sheet update should happen)',
      'Key stakeholders who need access or alerts, plus target go-live date',
    ],
    serviceOption: 'Workflow & AI Automation (Google Workspace / WhatsApp)',
    prefillBrief: 'Interested in Workflow & AI Automation to connect our forms, Google Workspace, and WhatsApp into a zero-touch pipeline.',
    waText: 'Hi Maryam, I want to Automate My Workflow with GenVentures Build.',
    emailSubject: 'Workflow & AI Automation Inquiry — GenVentures Build',
    emailBody: 'Hello Maryam & GenVentures Build Team,\n\nI would like to automate our business workflows.\n\nCurrent Process & Tools:\n',
  },
  'ai-agents': {
    tag: 'Core Service • Autonomous Intelligence',
    badge: 'TRENDING',
    accent: 'emerald',
    title: 'AI Agents — Autonomous Support, RAG & Tool-Calling Concierges',
    desc: 'Custom autonomous AI agents embedded directly on your website or messaging channels—capable of answering domain-specific questions from your knowledge base, qualifying leads, and routing ready buyers to WhatsApp or Email.',
    includes: [
      'RAG concierge trained on your docs',
      'Multi-step lead qualification logic',
      'Direct WhatsApp & email handoff',
    ],
    useCases: [
      '24/7 website sales & support',
      'Structured intake & triage bots',
      'Internal knowledge-base Q&A agents',
    ],
    outcomes: [
      'Instant 24/7 visitor responses',
      'Higher-intent leads on WhatsApp',
      'Consistent, doc-grounded answers',
    ],
    requirements: [
      'Primary agent role (e.g., 24/7 support concierge, lead qualifier, RAG Q&A, or intake triage)',
      'Knowledge source material (FAQ doc, service list, PDFs, or website URLs)',
      'Preferred escalation/handoff channel (WhatsApp number, email address, or booking form)',
      'Tone of voice & target deployment date',
    ],
    serviceOption: 'AI Agents (Autonomous Support / Lead / RAG Agent)',
    prefillBrief: 'Interested in deploying a custom AI Agent (Autonomous Support / Lead Qualification / RAG Assistant) for our brand.',
    waText: 'Hi Maryam, I would like to Deploy an AI Agent with GenVentures Build.',
    emailSubject: 'Custom AI Agent Inquiry — GenVentures Build',
    emailBody: 'Hello Maryam & GenVentures Build Team,\n\nI would like to deploy a custom AI Agent for my business.\n\nAgent Role & Channels:\n',
  },
  'valima-suite': {
    tag: 'Digital Product • Case Study',
    badge: 'IN DEMAND',
    accent: 'amber',
    title: 'Bespoke Interactive & Animated Wedding / Valima Invitation Suite',
    desc: 'A luxury 2-in-1 digital invitation package combining a tactile, physics-driven interactive HTML5 web card with a cinematic 3D ivory & gold animated video invitation ready for effortless WhatsApp & Instagram sharing.',
    includes: [
      'Ribbon-pull seal & curtain physics',
      'Live countdown, .ICS & WhatsApp RSVP',
      '3D ivory & gold motion video',
    ],
    useCases: [
      'Valima, Baraat & Nikah invites',
      'Destination events needing live RSVP',
      'Shareable reels plus web keepsakes',
    ],
    outcomes: [
      'Memorable luxury guest experience',
      'Faster RSVPs & map directions',
      'First working draft in 24 hours',
    ],
    requirements: [
      'Format choice (Interactive Web Card, 3D Animated Video Card, or Full 2-in-1 Suite)',
      'Event wording: couple/host names, parents/family line, date, timings, and venue address',
      'Theme preference (e.g., Royal Navy & Gold, Ivory & Gold, Emerald, or custom palette) + audio/nasheed choice',
      'RSVP WhatsApp number & Google Maps venue link, plus target send-out date',
    ],
    serviceOption: 'Digital Product (Interactive / 3D Invitation Suite)',
    prefillBrief: 'Interested in ordering a custom Interactive & Animated Wedding/Valima Invitation Suite.',
    waText: 'Hi Maryam, I saw the Valima Interactive & Video Invitation Suite on GenVentures Build and want to order one!',
    emailSubject: 'Custom Interactive & Video Invitation Suite Order — GenVentures Build',
    emailBody: 'Hello Maryam & GenVentures Build Team,\n\nI saw the Valima Invitation Suite and would like to order a custom invitation suite.\n\nEvent Date & Details:\n',
  },
  eqaib: {
    tag: 'Web Development • EdTech Hub Case Study',
    badge: 'CASE STUDY',
    accent: 'teal',
    title: 'GenVentures for EQAIB — Educational & Tech Hub',
    desc: 'A dark-mode digital academy engineered for high student engagement across Entrepreneurship, Quantum Computing, AI & Bioinformatics cohorts, featuring downloadable technical guides and automated enrollment.',
    includes: [
      'Structured cohort landing architecture',
      'Gated coding & robotics PDF guides',
      'Automated Sheets enrollment tracking',
    ],
    useCases: [
      'STEM academies & cohort bootcamps',
      'Gated lead-magnet student portals',
      'Multi-track course signup hubs',
    ],
    outcomes: [
      'Clear curriculum comparison for learners',
      'Zero manual spreadsheet data entry',
      'High-trust dark-mode tech presence',
    ],
    requirements: [
      'Program/cohort names, durations, and curriculum bullet points',
      'Lead-magnet assets (PDF guides, starter kits, or syllabus links)',
      'Brand logo, color guidelines, and enrollment destination (WhatsApp / Sheets / Email)',
      'Target cohort launch date',
    ],
    serviceOption: 'Web Development (Custom Website / Web App)',
    prefillBrief: 'Interested in an Educational / Cohort Hub website similar to GenVentures for EQAIB.',
    waText: 'Hi Maryam, I saw GenVentures for EQAIB and want to build an educational / cohort website.',
    emailSubject: 'Educational / Cohort Website Inquiry (EQAIB Case Study) — GenVentures Build',
    emailBody: 'Hello Maryam & GenVentures Build Team,\n\nI saw GenVentures for EQAIB and would like to build a similar educational hub.\n\nProgram Details & Launch Date:\n',
  },
  smartcart: {
    tag: 'Web Development • Mobile-First PWA Case Study',
    badge: 'CASE STUDY',
    accent: 'teal',
    title: 'SmartCart Budget Tracker — Mobile-First Web App',
    desc: 'A zero-latency, privacy-first personal shopping budget app built for real-time in-store use, allowing shoppers to track aisle totals and verify item removals via camera barcode scanning.',
    includes: [
      'Client-side local persistence',
      'Live budget threshold alerts',
      'Camera barcode scan verification',
    ],
    useCases: [
      'One-handed consumer utility PWAs',
      'Offline-ready budget & inventory apps',
      'Browser-based QR & barcode tools',
    ],
    outcomes: [
      'Zero-latency, login-free shopping',
      'Thumb-friendly mobile aisle UX',
      'Live mobile prototype in 24 hours',
    ],
    requirements: [
      'Core user workflow & key interactive features (e.g., scanner, tracker, calculator)',
      'Whether data should stay client-side (local storage) or sync to a backend',
      'Brand styling preferences and any sample screens or competitor links',
      'Target launch timeline',
    ],
    serviceOption: 'Web Development (Custom Website / Web App)',
    prefillBrief: 'Interested in a custom mobile-first web app similar to SmartCart Budget Tracker.',
    waText: 'Hi Maryam, I liked the SmartCart Budget Tracker and want to discuss a custom mobile-first web app.',
    emailSubject: 'Mobile-First Web App Inquiry (SmartCart Case Study) — GenVentures Build',
    emailBody: 'Hello Maryam & GenVentures Build Team,\n\nI liked the SmartCart Budget Tracker and would like to discuss building a custom web app.\n\nApp Idea & Timeline:\n',
  },
  pipeline: {
    tag: 'Automation & AI • Google Workspace Case Study',
    badge: 'HOT',
    accent: 'rose',
    title: 'Zero-Touch Enrollment & Lead Pipeline',
    desc: 'An end-to-end operational engine connecting website inquiry forms directly into Google Sheets, triggering personalized Gmail confirmations and gated Google Drive asset delivery via Apps Script.',
    includes: [
      'Sub-2s Apps Script execution',
      'Automated Drive folder permissions',
      'Sheets CRM & WhatsApp links',
    ],
    useCases: [
      'Course signups & client onboarding',
      'Automatic form-to-Sheets lead capture',
      'Instant Gmail & Drive confirmations',
    ],
    outcomes: [
      'Zero manual email or Drive sharing',
      'Every lead logged & fulfilled',
      'Zero extra SaaS subscription costs',
    ],
    requirements: [
      'Form fields you collect (name, email, WhatsApp, product/cohort choice, etc.)',
      'Google Workspace assets to connect (Sheets tracker, Drive folder/PDFs, Gmail copy)',
      'Confirmation email template & status tags needed in your CRM sheet',
      'Team members who should receive lead alerts and target go-live date',
    ],
    serviceOption: 'Workflow & AI Automation (Google Workspace / WhatsApp)',
    prefillBrief: 'Interested in setting up a Zero-Touch Lead & Asset Automation Pipeline like your Google Workspace case study.',
    waText: 'Hi Maryam, I want to set up a Zero-Touch Lead & Asset Automation Pipeline for my business.',
    emailSubject: 'Zero-Touch Lead Pipeline Inquiry — GenVentures Build',
    emailBody: 'Hello Maryam & GenVentures Build Team,\n\nI want to set up a Zero-Touch Lead & Asset Automation Pipeline.\n\nChannels & Workflow Details:\n',
  },
  'ai-concierge': {
    tag: 'AI Agents • Live Concierge Case Study',
    badge: 'TRENDING',
    accent: 'emerald',
    title: '24/7 Autonomous AI Customer & Lead Agent',
    desc: 'A custom autonomous AI concierge embedded directly on client websites—resolving visitor questions, guiding prospects through services and pricing, and routing qualified leads straight to WhatsApp & Email.',
    includes: [
      'Floating drawer with glowing launcher',
      'Quick prompt chips & rich replies',
      'Built-in WhatsApp & email handoff',
    ],
    useCases: [
      '24/7 agency & clinic pre-sales',
      'Interactive FAQ & service guides',
      'Automated website lead qualification',
    ],
    outcomes: [
      'Instant answers prevent site bounces',
      'Fewer repetitive basic DM inquiries',
      'Direct conversion to WhatsApp chat',
    ],
    requirements: [
      'Your top 10–15 customer questions, service tiers, and key differentiators',
      'Website URL or platform where the assistant will be embedded',
      'Direct WhatsApp number and email address for lead handoff',
      'Brand colors, assistant name, and target launch date',
    ],
    serviceOption: 'AI Agents (Autonomous Support / Lead / RAG Agent)',
    prefillBrief: 'Interested in embedding a 24/7 Autonomous AI Customer & Lead Agent on our website.',
    waText: 'Hi Maryam, I tested the 24/7 AI Concierge Agent on GenVentures Build and want one for my website.',
    emailSubject: '24/7 AI Concierge Agent Inquiry — GenVentures Build',
    emailBody: 'Hello Maryam & GenVentures Build Team,\n\nI would like a 24/7 AI Customer & Lead Agent for my website.\n\nWebsite & Use Case:\n',
  },
  aida: {
    tag: 'AI Agents • Award-Winning HealthTech',
    badge: 'TRENDING',
    accent: 'emerald',
    title: 'AIDA — AI Diagnostic Assistant',
    desc: 'Recognized with 1st Place at NIC Karachi and as a Technovation Semifinalist, AIDA streamlines preliminary symptom triage and structured diagnostic guidance using intelligent conversational logic.',
    includes: [
      'NIC Karachi 1st Place architecture',
      'Multi-step symptom triage intake',
      'Mobile-first accessible interface',
    ],
    useCases: [
      'HealthTech patient symptom triage',
      'Guided high-stakes intake flows',
      'Investor & competition AI MVPs',
    ],
    outcomes: [
      'Faster, structured user intake',
      'Clear risk-flagging & guidance',
      'Award-winning prototype execution',
    ],
    requirements: [
      'Domain/use-case brief and target user persona (patients, students, customers, etc.)',
      'Decision flow, intake questions, or clinical/domain guidelines to follow',
      'Safety guardrails & escalation rules (when to refer to a human/specialist)',
      'Target demo or pilot launch date',
    ],
    serviceOption: 'AI Agents (Autonomous Support / Lead / RAG Agent)',
    prefillBrief: 'Inspired by AIDA (AI Diagnostic Assistant) — interested in building a structured conversational AI / triage agent.',
    waText: 'Hi Maryam, I saw AIDA (AI Diagnostic Assistant) on GenVentures Build and would love to discuss an AI project.',
    emailSubject: 'Structured AI Agent Inquiry (AIDA Case Study) — GenVentures Build',
    emailBody: 'Hello Maryam & GenVentures Build Team,\n\nI saw AIDA (AI Diagnostic Assistant) on GenVentures Build and would like to discuss a custom AI agent.\n\nProject Overview:\n',
  },
};

function classifyFallbackTopic(query: string): ChatMessage['richType'] {
  const q = query.toLowerCase();
  if (q.includes('agent')) return 'agents';
  if (q.includes('valima') || q.includes('invitation') || q.includes('wedding') || q.includes('digital product')) {
    return 'valima';
  }
  if (q.includes('web') || q.includes('website') || q.includes('landing') || q.includes('app')) {
    return 'web';
  }
  if (q.includes('automat') || q.includes('workflow') || q.includes('workspace') || q.includes('aida')) {
    return 'automation';
  }
  if (q.includes('price') || q.includes('cost') || q.includes('book') || q.includes('contact') || q.includes('email') || q.includes('whatsapp')) {
    return 'pricing';
  }
  return 'default';
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<PortfolioCategory>('all');
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Invitation Demo Modal State
  const [inviteModalOpen, setInviteModalOpen] = useState(false);
  const [inviteMode, setInviteMode] = useState<'web' | 'video'>('web');
  const [inviteDemoKey, setInviteDemoKey] = useState(0);
  const [modalVideoMuted, setModalVideoMuted] = useState(true);
  const modalVideoRef = useRef<HTMLVideoElement>(null);
  const cardVideoRef = useRef<HTMLVideoElement>(null);

  // Service & Project Interactive Detail Modal State
  const [selectedDetailKey, setSelectedDetailKey] = useState<DetailKey | null>(null);
  const [checkedReqs, setCheckedReqs] = useState<Record<number, boolean>>({});

  // Contact Form State
  const [visitorName, setVisitorName] = useState('');
  const [serviceNeeded, setServiceNeeded] = useState('Web Development (Custom Website / Web App)');
  const [projectBrief, setProjectBrief] = useState('');
  const formRef = useRef<HTMLFormElement>(null);

  // AI Concierge Drawer State
  const [aiDrawerOpen, setAiDrawerOpen] = useState(false);
  const [aiInput, setAiInput] = useState('');
  const [aiThinking, setAiThinking] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      isUser: false,
      text: '',
      richType: 'welcome',
    },
  ]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const currentYear = new Date().getFullYear();

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, aiThinking]);

  useEffect(() => {
    if (cardVideoRef.current) {
      cardVideoRef.current.muted = true;
      cardVideoRef.current.play().catch(() => {});
    }
  }, [activeFilter]);

  useEffect(() => {
    if (inviteModalOpen && inviteMode === 'video' && modalVideoRef.current) {
      modalVideoRef.current.muted = modalVideoMuted;
      modalVideoRef.current.play().catch(() => {});
    }
  }, [inviteModalOpen, inviteMode, modalVideoMuted]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 3200);
  };

  const copyText = (textToCopy: string, successMessage?: string) => {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(textToCopy).then(
        () => showToast(successMessage || `Copied ${textToCopy}!`),
        () => fallbackCopy(textToCopy, successMessage)
      );
    } else {
      fallbackCopy(textToCopy, successMessage);
    }
  };

  const fallbackCopy = (textToCopy: string, successMessage?: string) => {
    const tempInput = document.createElement('textarea');
    tempInput.value = textToCopy;
    tempInput.style.position = 'fixed';
    tempInput.style.opacity = '0';
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
      document.execCommand('copy');
      showToast(successMessage || `Copied ${textToCopy}!`);
    } catch {
      showToast(textToCopy);
    }
    document.body.removeChild(tempInput);
  };

  const jumpToCategory = (category: PortfolioCategory) => {
    setActiveFilter(category);
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Invitation Demo Helpers
  const openInvitationModal = (mode: 'web' | 'video' = 'web') => {
    setInviteMode(mode);
    setInviteModalOpen(true);
  };

  // Service & Project Detail Modal Helpers
  const openDetailModal = (key: DetailKey) => {
    setCheckedReqs({});
    setSelectedDetailKey(key);
  };

  const toggleReqCheck = (idx: number) => {
    setCheckedReqs((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const prefillBriefFromDetail = (detail: DetailItem) => {
    const readyItems = detail.requirements.filter((_, idx) => checkedReqs[idx]);
    const readyNote =
      readyItems.length > 0 ? `\n\nReady on my end:\n- ${readyItems.join('\n- ')}` : '';
    setServiceNeeded(detail.serviceOption);
    setProjectBrief(`${detail.prefillBrief}${readyNote}`);
    setSelectedDetailKey(null);
    window.setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      document.getElementById('visitor-name')?.focus();
    }, 80);
    showToast('Project brief pre-filled below — add your name & send!');
  };

  // Contact Form Handlers
  const sendWhatsAppInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const formattedMessage =
      `Hello Maryam (GenVentures Build)! 👋\n\n` +
      `*Name / Brand:* ${visitorName.trim()}\n` +
      `*Service Needed:* ${serviceNeeded}\n` +
      `*Project Brief:* ${projectBrief.trim()}\n\n` +
      `Sent via GenVentures Build Website.`;

    const waUrl = `https://wa.me/923083020936?text=${encodeURIComponent(formattedMessage)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp with your formatted project brief...');
  };

  const openMailto = (
    mailtoUrl: string,
    toastText = 'Opening your email client to team.genventures.build@gmail.com...'
  ) => {
    const mailWin = window.open(mailtoUrl, '_blank');
    if (mailWin) {
      window.setTimeout(() => {
        try {
          const currentHref = mailWin.location.href;
          if (!mailWin.closed && (!currentHref || currentHref === 'about:blank')) {
            mailWin.close();
          }
        } catch {
          // Cross-origin redirect (e.g. webmail handler) — keep the tab open
        }
      }, 1500);
    } else {
      window.location.href = mailtoUrl;
    }
    showToast(toastText);
  };

  // AI Assistant Handlers
  const processUserAIQuery = (text: string) => {
    if (aiThinking) return;
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      isUser: true,
      text: trimmed,
    };
    setChatMessages((prev) => [...prev, userMsg]);
    setAiThinking(true);

    window.setTimeout(() => {
      const reply: ChatMessage = {
        id: `ai-${Date.now()}`,
        isUser: false,
        text: '',
        richType: classifyFallbackTopic(trimmed),
      };
      setChatMessages((prev) => [...prev, reply]);
      setAiThinking(false);
    }, 450);
  };

  const handleAIChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiInput.trim()) return;
    const q = aiInput;
    setAiInput('');
    processUserAIQuery(q);
  };

  const resetAIChat = () => {
    setChatMessages([
      {
        id: `welcome-${Date.now()}`,
        isUser: false,
        text: '',
        richType: 'welcome',
      },
    ]);
  };

  const renderRichBotReply = (type: ChatMessage['richType']) => {
    switch (type) {
      case 'welcome':
        return (
          <>
            Welcome to <strong className="text-amber-300">GenVentures Build</strong>! I&apos;m Maryam Haque&apos;s in-website AI Concierge. Ask me anything about our 4 core services (<strong>Web Development</strong>, <strong>Digital Products</strong>, <strong>Workflow &amp; AI Automation</strong>, and <strong>AI Agents</strong>), portfolio demos, timelines, or booking via WhatsApp &amp; Email!
          </>
        );
      case 'agents':
        return (
          <>
            We build custom <strong>Autonomous AI Agents</strong>—including 24/7 customer support concierges, lead-qualification bots, knowledge-base (RAG) assistants, and multi-step tool-calling agents integrated directly into your website or WhatsApp. Message Maryam at{' '}
            <a href="https://wa.me/923083020936" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline font-mono">
              +92 308 3020936
            </a>{' '}
            or email{' '}
            <a
              href="mailto:team.genventures.build@gmail.com"
              onClick={(e) => {
                e.preventDefault();
                openMailto(e.currentTarget.href);
              }}
              className="text-teal-300 underline font-mono"
            >
              team.genventures.build@gmail.com
            </a>{' '}
            to scope yours!
          </>
        );
      case 'valima':
        return (
          <>
            Our <strong>Bespoke Wedding &amp; Valima Invitation Suite</strong> combines two luxury formats: (1) an <strong>Interactive Web Card</strong> with ribbon-pull wax seal, velvet curtains, falling petals, scratch-to-reveal date, <code className="text-teal-300 font-mono text-xs">.ics</code> calendar download &amp; WhatsApp RSVP, plus (2) a <strong>3D Ivory &amp; Gold Animated Video Card</strong>. Click <em>&ldquo;Launch Interactive Live Preview&rdquo;</em> in the Portfolio or reach out on WhatsApp at <strong>+92 308 3020936</strong>!
          </>
        );
      case 'web':
        return (
          <>
            Maryam Haque builds fast, responsive websites, educational hubs (like <strong>GenVentures for EQAIB</strong>), and mobile-first web apps (like <strong>SmartCart Budget Tracker</strong>). Book a consultation via{' '}
            <a href="https://wa.me/923083020936" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline font-semibold">
              WhatsApp (+92 308 3020936)
            </a>{' '}
            or{' '}
            <a
              href="mailto:team.genventures.build@gmail.com"
              onClick={(e) => {
                e.preventDefault();
                openMailto(e.currentTarget.href);
              }}
              className="text-teal-300 underline"
            >
              team.genventures.build@gmail.com
            </a>
            .
          </>
        );
      case 'automation':
        return (
          <>
            Our <strong>Workflow &amp; AI Automation</strong> service connects Google Forms, Sheets, Gmail, Drive, and WhatsApp into zero-touch pipelines using custom Apps Script and AI logic (like our NIC Karachi 1st Place winner <strong>AIDA</strong>). Let&apos;s automate your operations—reach out at <strong>+92 308 3020936</strong>!
          </>
        );
      case 'pricing':
        return (
          <>
            Every project is tailored to your scope and timeline. You can chat directly with founder <strong>Maryam Haque</strong> on WhatsApp at{' '}
            <a href="https://wa.me/923083020936" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline font-mono font-semibold">
              +92 308 3020936
            </a>{' '}
            or email{' '}
            <a
              href="mailto:team.genventures.build@gmail.com"
              onClick={(e) => {
                e.preventDefault();
                openMailto(e.currentTarget.href);
              }}
              className="text-teal-300 underline font-mono"
            >
              team.genventures.build@gmail.com
            </a>{' '}
            for a fast quote.
          </>
        );
      default:
        return (
          <>
            At <strong>GenVentures Build</strong>, founder <strong>Maryam Haque</strong> specializes in <strong>Web Development</strong>, <strong>Digital Products</strong>, <strong>Workflow &amp; AI Automation</strong>, and <strong>AI Agents</strong>. Message us directly on WhatsApp (
            <a href="https://wa.me/923083020936" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline font-mono">
              +92 308 3020936
            </a>
            ) or email{' '}
            <a
              href="mailto:team.genventures.build@gmail.com"
              onClick={(e) => {
                e.preventDefault();
                openMailto(e.currentTarget.href);
              }}
              className="text-teal-300 underline font-mono"
            >
              team.genventures.build@gmail.com
            </a>{' '}
            to start your build!
          </>
        );
    }
  };

  const showDigitalProducts = activeFilter === 'all' || activeFilter === 'digital-products';
  const showWebDev = activeFilter === 'all' || activeFilter === 'web-dev';
  const showAutomation = activeFilter === 'all' || activeFilter === 'automation';
  const showAiAgents = activeFilter === 'all' || activeFilter === 'ai-agents';

  const selectedDetail = selectedDetailKey ? DETAIL_ITEMS[selectedDetailKey] : null;

  return (
    <div className="min-h-screen bg-[#070B14] text-slate-50 relative">
      {/* Ambient Top & Radial Glows */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 w-[520px] h-[520px] bg-teal-500/10 rounded-full blur-[130px]" />
        <div className="absolute top-1/3 -right-32 w-[460px] h-[460px] bg-amber-500/10 rounded-full blur-[130px]" />
        <div className="absolute bottom-0 left-10 w-[440px] h-[440px] bg-cyan-500/10 rounded-full blur-[130px]" />
      </div>

      {/* Toast Notification (Replaces alert) */}
      <div
        className={`fixed top-24 right-5 z-[10000] transform transition-transform duration-300 glass-card border-teal-500/40 px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 max-w-sm ${
          toastMsg ? 'translate-x-0' : 'translate-x-[130%]'
        }`}
      >
        <span className="w-8 h-8 rounded-xl bg-teal-500/20 text-teal-300 flex items-center justify-center shrink-0">
          <i className="fa-solid fa-check" />
        </span>
        <p className="text-sm text-slate-100 font-medium">{toastMsg || 'Copied to clipboard!'}</p>
      </div>

      {/* =========================================================
           1. NAVIGATION BAR
      ========================================================== */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070B14]/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Brand Logo */}
            <a href="#top" className="flex items-center gap-3 group">
              <div className="w-11 h-11 rounded-xl bg-[#040B1A] border border-cyan-400/35 p-1 shadow-lg shadow-cyan-500/15 group-hover:scale-105 group-hover:border-teal-300/60 transition-all overflow-hidden flex items-center justify-center">
                <img
                  src="/assets/aistudio/GenVentures_Build_Tech_Logo_943f90e4.png"
                  alt="GenVentures Build Logo"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = 'https://placehold.co/88x88/040B1A/2DD4BF?text=GV';
                  }}
                  className="w-full h-full object-contain rounded-lg"
                />
              </div>
              <div>
                <span className="font-display font-bold text-lg sm:text-xl tracking-tight text-white block leading-none">
                  GenVentures <span className="text-gradient-gold">Build</span>
                </span>
                <span className="font-mono text-[10px] tracking-widest uppercase text-teal-400/90">by Maryam Haque</span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
              <a href="#services" className="hover:text-teal-300 transition-colors">
                Services
              </a>
              <div className="relative group">
                <a href="#portfolio" className="hover:text-teal-300 transition-colors inline-flex items-center gap-1.5 py-2">
                  Portfolio <i className="fa-solid fa-chevron-down text-[10px] text-slate-400 group-hover:text-teal-300" />
                </a>
                {/* Quick category jump dropdown */}
                <div className="absolute left-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 w-60">
                  <div className="glass-card rounded-2xl p-2 shadow-2xl border border-white/10 space-y-1">
                    <button
                      type="button"
                      onClick={() => jumpToCategory('web-dev')}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs text-slate-200 hover:bg-teal-500/15 hover:text-teal-300 flex items-center justify-between cursor-pointer"
                    >
                      <span>Web Development</span>
                      <span className="text-teal-300 bg-teal-500/15 px-1.5 py-0.5 rounded font-mono text-[10px]">Featured</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => jumpToCategory('digital-products')}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs text-slate-200 hover:bg-amber-500/15 hover:text-amber-300 flex items-center justify-between cursor-pointer"
                    >
                      <span>Digital Products</span>
                      <span className="text-amber-300 bg-amber-500/15 px-1.5 py-0.5 rounded font-mono text-[10px]">In Demand</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => jumpToCategory('automation')}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs text-slate-200 hover:bg-rose-500/15 hover:text-rose-300 flex items-center justify-between cursor-pointer"
                    >
                      <span>AI &amp; Automation</span>
                      <span className="text-rose-300 bg-rose-500/15 px-1.5 py-0.5 rounded font-mono text-[10px]">Hot</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => jumpToCategory('ai-agents')}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs text-slate-200 hover:bg-emerald-500/15 hover:text-emerald-300 flex items-center justify-between cursor-pointer"
                    >
                      <span>AI Agents</span>
                      <span className="text-emerald-300 bg-emerald-500/15 px-1.5 py-0.5 rounded font-mono text-[10px]">Trending</span>
                    </button>
                  </div>
                </div>
              </div>
              <a href="#about" className="hover:text-teal-300 transition-colors">
                About
              </a>
              <a href="#contact" className="hover:text-teal-300 transition-colors">
                Contact
              </a>
            </nav>

            {/* Primary CTA + Mobile Hamburger */}
            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/923083020936?text=Hi%20Maryam%2C%20I%20visited%20GenVentures%20Build%20and%20would%20like%20to%20book%20a%20project%20consultation."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-slate-950 shadow-lg shadow-teal-500/25 hover:brightness-110 active:scale-[0.98] transition-all"
              >
                <i className="fa-brands fa-whatsapp text-base" />
                <span>Book on WhatsApp</span>
              </a>

              <button
                type="button"
                aria-label="Toggle Menu"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="md:hidden p-2.5 rounded-xl glass-card text-slate-200 hover:text-teal-300 cursor-pointer"
              >
                <i className="fa-solid fa-bars text-lg" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 bg-[#070B14]/95 px-4 pt-3 pb-5 space-y-2">
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-slate-200 hover:bg-white/5"
            >
              Services (Web, Digital Products, Automation &amp; AI Agents)
            </a>
            <a
              href="#portfolio"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-slate-200 hover:bg-white/5"
            >
              Portfolio Showcase
            </a>
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-slate-200 hover:bg-white/5"
            >
              About Maryam Haque
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-slate-200 hover:bg-white/5"
            >
              Contact &amp; Booking
            </a>
          </div>
        )}
      </header>

      {/* =========================================================
           2. HERO SECTION
      ========================================================== */}
      <section id="top" className="relative z-10 bg-grid-pattern pt-14 pb-20 sm:pt-20 sm:pb-28 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            {/* Credential Pill Badge */}
            <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-full glass-card border-amber-400/30 mb-8 shadow-lg">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span className="font-mono text-xs sm:text-[13px] text-amber-300 tracking-wide">
                Certified Web Developer &bull; Digital Products Creator &bull; AI &amp; Automation Expert
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[1.12] mb-6">
              Building <span className="text-gradient-teal">Intelligent Web Experiences</span>, Digital Assets &amp;{' '}
              <span className="text-gradient-gold">Autonomous AI Agents</span>.
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg lg:text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto mb-10">
              Founded by <strong className="text-white font-semibold">Maryam Haque</strong>,{' '}
              <span className="text-teal-300 font-medium">GenVentures Build</span> crafts high-converting custom websites, bespoke interactive digital products, workflow automations, and autonomous AI agents that scale your brand effortlessly.
            </p>

            {/* Dual CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
              <a
                href="https://wa.me/923083020936?text=Hello%20Maryam!%20I'd%20love%20to%20start%20a%20project%20with%20GenVentures%20Build."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 rounded-2xl font-semibold text-base bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-slate-950 shadow-xl shadow-amber-500/25 hover:brightness-110 active:scale-[0.99] transition-all"
              >
                <i className="fa-brands fa-whatsapp text-xl" />
                <span>Start a Project on WhatsApp</span>
                <span className="font-mono text-xs bg-slate-950/15 px-2 py-0.5 rounded-lg">+92 308 3020936</span>
              </a>

              <a
                href="#portfolio"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl font-semibold text-base glass-card text-white hover:border-teal-400/50 hover:bg-slate-800/70 transition-all"
              >
                <span>Explore Selected Work</span>
                <i className="fa-solid fa-arrow-down text-teal-400 text-sm" />
              </a>
            </div>

            {/* Direct Email Address in Hero */}
            <div className="inline-flex flex-wrap items-center justify-center gap-2.5 px-4 py-2.5 rounded-2xl glass-card border-teal-400/25 mb-12 text-xs sm:text-sm">
              <span className="text-slate-400 inline-flex items-center gap-2">
                <i className="fa-regular fa-envelope text-teal-400" />
                <span>Email:</span>
              </span>
              <a
                href="mailto:team.genventures.build@gmail.com"
                onClick={(e) => {
                  e.preventDefault();
                  openMailto(e.currentTarget.href);
                }}
                className="font-mono font-medium text-teal-300 hover:text-teal-200 transition-colors"
              >
                team.genventures.build@gmail.com
              </a>
              <button
                type="button"
                onClick={() => copyText('team.genventures.build@gmail.com', 'Studio email copied!')}
                className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/15 text-[11px] font-mono text-slate-200 inline-flex items-center gap-1 transition-colors cursor-pointer"
                title="Copy email"
              >
                <i className="fa-regular fa-copy" />
                <span>Copy</span>
              </button>
            </div>

            {/* 4 Capability / Trust Pillars Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
              <div className="glass-card rounded-2xl p-5 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-teal-500/15 border border-teal-400/30 text-teal-300 flex items-center justify-center shrink-0">
                  <i className="fa-solid fa-code text-base" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-white text-sm">Custom Web Dev</h3>
                  <p className="text-xs text-slate-400 mt-1">Responsive architectures &amp; conversion-first web apps.</p>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-5 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-400/30 text-amber-300 flex items-center justify-center shrink-0">
                  <i className="fa-solid fa-wand-magic-sparkles text-base" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-white text-sm">Digital Products</h3>
                  <p className="text-xs text-slate-400 mt-1">Interactive event suites, 3D video invites &amp; templates.</p>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-5 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 flex items-center justify-center shrink-0">
                  <i className="fa-solid fa-gears text-base" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-white text-sm">Workflow Automation</h3>
                  <p className="text-xs text-slate-400 mt-1">Zero-touch Workspace, Sheets &amp; WhatsApp pipelines.</p>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-5 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 flex items-center justify-center shrink-0">
                  <i className="fa-solid fa-robot text-base" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-white text-sm">Autonomous AI Agents</h3>
                  <p className="text-xs text-slate-400 mt-1">RAG knowledge assistants &amp; tool-calling concierges.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
           3. SERVICES / CORE PILLARS (4-Service Responsive Grid)
      ========================================================== */}
      <section id="services" className="relative z-10 py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-teal-400 block mb-2">// Core Capabilities</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
                Four Pillars of <span className="text-gradient-teal">GenVentures Build</span>
              </h2>
            </div>
            <p className="text-slate-400 max-w-md text-sm sm:text-base">
              Every build merges clean engineering, refined visual craft, smart automation, and autonomous AI agents so you get measurable results without technical friction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {/* Pillar 1: Web Development (Tagged: Trending) */}
            <div className="glass-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden border-teal-400/30 group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/15 rounded-full blur-2xl group-hover:bg-teal-500/25 transition-all" />
              <div>
                <div className="flex items-center justify-between gap-2 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-400/20 to-cyan-500/20 border border-teal-400/30 flex items-center justify-center text-teal-300 text-xl">
                    <i className="fa-solid fa-laptop-code" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-teal-200 px-3 py-1 rounded-full bg-gradient-to-r from-teal-500/25 to-cyan-500/25 border border-teal-400/40 shadow-sm shadow-teal-500/20">
                    <i className="fa-solid fa-arrow-trend-up text-[10px]" /> Trending
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-3">Web Development</h3>
                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  Custom responsive websites, interactive web applications, high-converting landing pages, and modern UI/UX engineered for speed and mobile perfection.
                </p>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300 mb-8">
                  <li className="flex items-center gap-2.5">
                    <i className="fa-solid fa-circle-check text-teal-400 text-xs" /> Responsive Agency &amp; Brand Websites
                  </li>
                  <li className="flex items-center gap-2.5">
                    <i className="fa-solid fa-circle-check text-teal-400 text-xs" /> Interactive Web Apps &amp; Learning Hubs
                  </li>
                  <li className="flex items-center gap-2.5">
                    <i className="fa-solid fa-circle-check text-teal-400 text-xs" /> High-Converting UI/UX &amp; SEO Performance
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => openDetailModal('web-dev')}
                className="inline-flex items-center justify-between w-full px-4 py-3 rounded-xl bg-teal-500/10 hover:bg-teal-500/20 border border-teal-400/30 text-sm font-medium text-teal-300 transition-all cursor-pointer"
              >
                <span>Request Web Dev Quote</span>
                <i className="fa-solid fa-arrow-right" />
              </button>
            </div>

            {/* Pillar 2: Digital Products Creation (Tagged: In Demand) */}
            <div className="glass-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden border-amber-400/30 group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl group-hover:bg-amber-500/20 transition-all" />
              <div>
                <div className="flex items-center justify-between gap-2 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400/20 to-yellow-500/20 border border-amber-400/35 flex items-center justify-center text-amber-300 text-xl">
                    <i className="fa-solid fa-gem" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-amber-200 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500/25 to-yellow-500/25 border border-amber-400/40 shadow-sm shadow-amber-500/20">
                    <i className="fa-solid fa-bolt text-[10px]" /> In Demand
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-3">Digital Products Creation</h3>
                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  Memorable interactive digital invitations, animated event suites, structured e-books &amp; guides, Notion/Canva systems, and ready-to-monetize digital assets.
                </p>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300 mb-8">
                  <li className="flex items-center gap-2.5">
                    <i className="fa-solid fa-circle-check text-amber-400 text-xs" /> Interactive Web &amp; 3D Video Invitations
                  </li>
                  <li className="flex items-center gap-2.5">
                    <i className="fa-solid fa-circle-check text-amber-400 text-xs" /> Technical Guides, E-Books &amp; Course Kits
                  </li>
                  <li className="flex items-center gap-2.5">
                    <i className="fa-solid fa-circle-check text-amber-400 text-xs" /> Custom Notion &amp; Canva Creator Templates
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => openDetailModal('digital-products')}
                className="inline-flex items-center justify-between w-full px-4 py-3 rounded-xl bg-white/5 hover:bg-amber-500/15 border border-white/10 hover:border-amber-400/40 text-sm font-medium text-amber-300 transition-all cursor-pointer"
              >
                <span>Commission Digital Product</span>
                <i className="fa-solid fa-arrow-right" />
              </button>
            </div>

            {/* Pillar 3: Workflow & AI Automation (Tagged: Hot) */}
            <div className="glass-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden border-rose-400/30 group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/15 rounded-full blur-2xl group-hover:bg-rose-500/25 transition-all" />
              <div>
                <div className="flex items-center justify-between gap-2 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400/20 to-rose-500/20 border border-rose-400/35 flex items-center justify-center text-rose-300 text-xl">
                    <i className="fa-solid fa-microchip" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-rose-200 px-3 py-1 rounded-full bg-gradient-to-r from-rose-500/30 to-amber-500/30 border border-rose-400/45 shadow-sm shadow-rose-500/25">
                    <i className="fa-solid fa-fire text-[10px] text-amber-300" /> Hot
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-3">Workflow &amp; AI Automation</h3>
                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  WhatsApp &amp; Google Workspace automations, instant lead-capture pipelines, and zero-touch operations that eliminate repetitive tasks and save hours weekly.
                </p>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300 mb-8">
                  <li className="flex items-center gap-2.5">
                    <i className="fa-solid fa-circle-check text-cyan-400 text-xs" /> Google Sheets, Gmail &amp; Apps Script Flows
                  </li>
                  <li className="flex items-center gap-2.5">
                    <i className="fa-solid fa-circle-check text-cyan-400 text-xs" /> Automated WhatsApp &amp; Lead Routing
                  </li>
                  <li className="flex items-center gap-2.5">
                    <i className="fa-solid fa-circle-check text-cyan-400 text-xs" /> Zero-Touch Digital Asset Fulfillment
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => openDetailModal('automation')}
                className="inline-flex items-center justify-between w-full px-4 py-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-400/30 text-sm font-medium text-rose-200 transition-all cursor-pointer"
              >
                <span>Automate Your Workflow</span>
                <i className="fa-solid fa-arrow-right" />
              </button>
            </div>

            {/* Pillar 4: AI Agents (Tagged: Trending) */}
            <div className="glass-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden border-emerald-400/30 group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/15 rounded-full blur-2xl group-hover:bg-emerald-500/25 transition-all" />
              <div>
                <div className="flex items-center justify-between gap-2 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400/20 to-teal-500/20 border border-emerald-400/35 flex items-center justify-center text-emerald-300 text-xl">
                    <i className="fa-solid fa-robot" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-200 px-3 py-1 rounded-full bg-gradient-to-r from-emerald-500/25 to-teal-500/25 border border-emerald-400/40 shadow-sm shadow-emerald-500/20">
                    <i className="fa-solid fa-arrow-trend-up text-[10px]" /> Trending
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-3">AI Agents</h3>
                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  Custom autonomous AI support agents, lead-qualification concierges, knowledge-base RAG assistants, and multi-step tool-calling agents integrated into your stack.
                </p>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300 mb-8">
                  <li className="flex items-center gap-2.5">
                    <i className="fa-solid fa-circle-check text-emerald-400 text-xs" /> Autonomous Support &amp; Lead-Qualifying Agents
                  </li>
                  <li className="flex items-center gap-2.5">
                    <i className="fa-solid fa-circle-check text-emerald-400 text-xs" /> Custom Knowledge-Base (RAG) Assistants
                  </li>
                  <li className="flex items-center gap-2.5">
                    <i className="fa-solid fa-circle-check text-emerald-400 text-xs" /> Multi-Step Tool-Calling Web &amp; WhatsApp Agents
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => openDetailModal('ai-agents')}
                className="inline-flex items-center justify-between w-full px-4 py-3 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-400/30 text-sm font-medium text-emerald-300 transition-all cursor-pointer"
              >
                <span>Deploy an AI Agent</span>
                <i className="fa-solid fa-arrow-right" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
           4. FEATURED PORTFOLIO SHOWCASE (Interactive Filter Tabs)
      ========================================================== */}
      <section id="portfolio" className="relative z-10 py-20 sm:py-28 border-t border-white/5 bg-[#090E1A]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header & Filter Tabs */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-amber-400 block mb-2">
                // Selected Builds &amp; Case Studies
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
                Portfolio <span className="text-gradient-gold">Showcase</span>
              </h2>
            </div>

            {/* Interactive Filter Tabs */}
            <div role="tablist" aria-label="Portfolio Categories" className="inline-flex flex-wrap gap-2 p-1.5 rounded-2xl glass-card border-white/10">
              {(
                [
                  { key: 'all', label: 'All Work (6)' },
                  { key: 'digital-products', label: 'Digital Products' },
                  { key: 'web-dev', label: 'Web Development' },
                  { key: 'automation', label: 'Automation' },
                  { key: 'ai-agents', label: 'AI Agents' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveFilter(tab.key)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    activeFilter === tab.key
                      ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-slate-950 shadow'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* =========================================================
               DIGITAL PRODUCTS CASE STUDY (Valima Invitation Suite)
          ========================================================== */}
          {showDigitalProducts && (
            <div className="mb-10">
              <div className="glass-card rounded-3xl overflow-hidden border border-amber-400/35 shadow-2xl shadow-amber-500/5">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Left Visual Split: Dual Aesthetic Preview Cards */}
                  <div className="lg:col-span-5 bg-gradient-to-br from-[#0F172A] via-[#131C31] to-[#0B1220] p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10 relative">
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider px-3 py-1 rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/30">
                        <i className="fa-solid fa-bolt text-[10px]" /> In Demand &bull; Digital Product Suite
                      </span>
                      <span className="font-mono text-[11px] text-teal-300">2-in-1 Experience</span>
                    </div>

                    {/* Side-by-Side Miniature Visual Artboards */}
                    <div className="grid grid-cols-2 gap-3.5 my-auto items-stretch">
                      {/* Card A: Interactive Web Invitation */}
                      <div
                        onClick={() => openInvitationModal('web')}
                        className="cursor-pointer group rounded-2xl p-4 bg-gradient-to-b from-[#0D1B3E] via-[#13295A] to-[#0B1530] border border-sky-300/30 shadow-xl relative overflow-hidden transition-transform hover:-translate-y-1 flex flex-col justify-center"
                      >
                        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-sky-300 via-amber-300 to-sky-300" />
                        <div className="text-center py-2">
                          <span className="inline-block font-mono text-[9px] uppercase tracking-widest text-sky-300 mb-2">Interactive HTML</span>
                          <div className="w-12 h-12 mx-auto rounded-full bg-gradient-to-br from-amber-300 via-amber-500 to-amber-700 p-[2px] shadow-lg shadow-amber-500/30 mb-2.5 flex items-center justify-center">
                            <div className="w-full h-full rounded-full border border-amber-200/60 flex items-center justify-center font-serif font-bold text-slate-950 text-xs">
                              <i className="fa-solid fa-envelope-open-text text-sm" />
                            </div>
                          </div>
                          <p className="font-serif italic text-sky-100 text-xs">Valima Invitation</p>
                          <p className="text-[10px] text-sky-300/80 mt-0.5">Interactive Suite</p>
                          <div className="mt-3 inline-flex items-center gap-1 text-[10px] font-mono text-amber-300 bg-white/5 px-2 py-1 rounded-lg group-hover:bg-amber-400 group-hover:text-slate-950 transition-colors">
                            <i className="fa-solid fa-hand-pointer" /> Tap Demo
                          </div>
                        </div>
                      </div>

                      {/* Card B: Animated 3D Video Invitation */}
                      <div
                        onClick={() => openInvitationModal('video')}
                        className="cursor-pointer group rounded-2xl p-2.5 bg-gradient-to-b from-[#FAF5EB] via-[#F3E9D6] to-[#E9D8B8] border border-amber-500/40 shadow-xl relative overflow-hidden transition-transform hover:-translate-y-1 flex flex-col justify-between"
                      >
                        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber-500 via-yellow-300 to-amber-500 z-10" />
                        <div className="relative rounded-xl overflow-hidden aspect-[9/14] bg-[#FAF5EB] border border-amber-500/30">
                          <video
                            ref={cardVideoRef}
                            src="/assets/aistudio/Animated_Invitation_For_Mamoo_Jaan_add2950f.mp4"
                            autoPlay
                            loop
                            muted
                            playsInline
                            preload="auto"
                            onLoadedMetadata={(e) => {
                              e.currentTarget.muted = true;
                              e.currentTarget.play().catch(() => {});
                            }}
                            onCanPlay={(e) => {
                              e.currentTarget.muted = true;
                              e.currentTarget.play().catch(() => {});
                            }}
                            className="w-full h-full object-cover"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-amber-950/75 via-transparent to-amber-950/30 flex flex-col items-center justify-between p-2">
                            <span className="inline-block font-mono text-[9px] uppercase tracking-widest text-amber-50 bg-amber-950/70 backdrop-blur-sm px-2 py-0.5 rounded-full">
                              3D Motion Video
                            </span>
                            <div className="w-9 h-9 rounded-full bg-amber-400/90 text-slate-950 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                              <i className="fa-solid fa-play text-xs ml-0.5" />
                            </div>
                            <span className="inline-flex items-center gap-1 text-[10px] font-mono text-amber-50 bg-amber-950/75 backdrop-blur-sm px-2.5 py-1 rounded-lg group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                              <i className="fa-solid fa-film" /> Watch Video
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Launch Interactive Live Preview Button */}
                    <button
                      type="button"
                      onClick={() => openInvitationModal('web')}
                      className="mt-6 w-full py-3.5 px-5 rounded-2xl font-semibold text-sm bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-slate-950 shadow-lg shadow-amber-500/20 hover:brightness-110 transition-all flex items-center justify-center gap-2.5 cursor-pointer"
                    >
                      <i className="fa-solid fa-wand-magic-sparkles" />
                      <span>Launch Interactive Live Preview</span>
                    </button>
                  </div>

                  {/* Right Details */}
                  <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="font-mono text-xs text-amber-300 bg-amber-500/15 border border-amber-400/30 px-2.5 py-0.5 rounded-md">
                          In Demand
                        </span>
                        <span className="font-mono text-xs text-teal-300 bg-teal-500/10 border border-teal-400/25 px-2.5 py-0.5 rounded-md">
                          Digital Product
                        </span>
                        <span className="font-mono text-xs text-slate-400">Interactive HTML5 + 3D Motion Suite</span>
                      </div>

                      <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mb-3">
                        Bespoke Interactive &amp; Animated Wedding/Valima Invitation Suite
                      </h3>

                      <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                        A luxury dual-format digital invitation experience replacing static paper cards with tactile web physics, one-tap guest utilities, and cinematic 3D motion graphics.
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                        <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4">
                          <div className="flex items-center gap-2 text-sky-300 font-display font-semibold text-sm mb-2">
                            <i className="fa-solid fa-envelope-open-text" />
                            <span>1. Interactive Web Card</span>
                          </div>
                          <p className="font-mono text-[11px] text-slate-400 mb-2">Interactive_Invite.html</p>
                          <ul className="text-xs text-slate-300 space-y-1.5">
                            <li>&bull; Tactile ribbon-pull wax seal &amp; velvet curtain reveal</li>
                            <li>&bull; Falling blue petal physics &amp; tassel date unroller</li>
                            <li>
                              &bull; Scratch-to-reveal live countdown &amp; <code className="text-teal-300">.ics</code> calendar
                            </li>
                            <li>&bull; Illustrated venue map &amp; one-tap WhatsApp RSVP</li>
                          </ul>
                        </div>

                        <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4">
                          <div className="flex items-center gap-2 text-amber-300 font-display font-semibold text-sm mb-2">
                            <i className="fa-solid fa-clapperboard" />
                            <span>2. Animated Video Card</span>
                          </div>
                          <p className="font-mono text-[11px] text-slate-400 mb-2">3D Motion Reveal (video_1.mp4)</p>
                          <ul className="text-xs text-slate-300 space-y-1.5">
                            <li>&bull; 3D-embossed ivory &amp; gold floral wax-seal animation</li>
                            <li>&bull; Shimmering silk curtains &amp; Qur&apos;anic calligraphy reveal</li>
                            <li>&bull; Warm lantern-lit ceremony &amp; dinner schedule</li>
                            <li>&bull; Animated Save-the-Date calendar &amp; venue card</li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
                      <div className="flex flex-wrap gap-2">
                        <span className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-white/5 text-slate-300">HTML5 Physics</span>
                        <span className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-white/5 text-slate-300">Canvas Scratch Card</span>
                        <span className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-white/5 text-slate-300">.ICS Calendar</span>
                        <span className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-white/5 text-slate-300">WhatsApp RSVP</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => openDetailModal('valima-suite')}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-amber-300 hover:text-amber-200 cursor-pointer"
                      >
                        <span>Order Custom Event Suite</span>
                        <i className="fa-solid fa-arrow-right text-xs" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================
               GRID OF WEB DEVELOPMENT, AUTOMATION & AI AGENTS PROJECTS
          ========================================================== */}
          {(showWebDev || showAutomation || showAiAgents) && (
            <div
              className={`grid grid-cols-1 gap-6 ${
                activeFilter === 'web-dev'
                  ? 'md:grid-cols-2'
                  : activeFilter === 'automation'
                  ? 'max-w-xl'
                  : 'md:grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {/* Web Dev Project 1: GenVentures for EQAIB */}
              {showWebDev && (
                <article className="glass-card rounded-3xl p-6 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="font-mono text-[11px] px-3 py-1 rounded-full bg-teal-500/15 text-teal-300 border border-teal-400/30">
                        Web Development
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-teal-200 bg-teal-500/15 border border-teal-400/30 px-2.5 py-0.5 rounded-full">
                        <i className="fa-solid fa-star text-[9px]" /> Featured
                      </span>
                    </div>
                    <div className="h-36 rounded-2xl bg-gradient-to-br from-teal-950 via-slate-900 to-cyan-950 border border-teal-400/25 p-4 mb-5 flex flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] text-teal-300 bg-teal-500/15 px-2 py-0.5 rounded">EDTECH HUB</span>
                        <i className="fa-solid fa-graduation-cap text-teal-300 text-sm" />
                      </div>
                      <div>
                        <p className="font-display font-bold text-white text-base">GenVentures for EQAIB</p>
                        <p className="text-[11px] text-teal-200/80 mt-0.5">Entrepreneurship, Quantum, AI &amp; Bio Cohorts</p>
                      </div>
                    </div>
                    <h3 className="font-display font-bold text-xl text-white mb-2">
                      GenVentures for EQAIB — Educational &amp; Tech Hub
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed mb-5">
                      Dark-mode digital academy engineered for student engagement across 1–2 month cohorts, featuring gated robotics/coding starter guides and automated enrollment workflows.
                    </p>
                  </div>
                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      <span className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-white/5 text-slate-300">Cohort Architecture</span>
                      <span className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-white/5 text-slate-300">Lead Magnet PDFs</span>
                      <span className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-white/5 text-slate-300">Responsive UI</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => openDetailModal('eqaib')}
                      className="w-full py-2.5 px-4 rounded-xl bg-teal-500/10 hover:bg-teal-500/20 border border-teal-400/30 text-xs font-semibold text-teal-300 transition-all cursor-pointer"
                    >
                      View Case Overview &rarr;
                    </button>
                  </div>
                </article>
              )}

              {/* Web Dev Project 2: SmartCart Budget Tracker */}
              {showWebDev && (
                <article className="glass-card rounded-3xl p-6 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="font-mono text-[11px] px-3 py-1 rounded-full bg-teal-500/15 text-teal-300 border border-teal-400/30">
                        Web Development
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-teal-200 bg-teal-500/15 border border-teal-400/30 px-2.5 py-0.5 rounded-full">
                        <i className="fa-solid fa-star text-[9px]" /> Featured
                      </span>
                    </div>
                    <div className="h-36 rounded-2xl bg-gradient-to-br from-cyan-950 via-slate-900 to-emerald-950 border border-cyan-400/25 p-4 mb-5 flex flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] text-cyan-300 bg-cyan-500/15 px-2 py-0.5 rounded">MOBILE-FIRST PWA</span>
                        <i className="fa-solid fa-barcode text-cyan-300 text-sm" />
                      </div>
                      <div>
                        <p className="font-display font-bold text-white text-base">SmartCart Budget Tracker</p>
                        <p className="text-[11px] text-cyan-200/80 mt-0.5">Real-Time Cart Totals &amp; Barcode Scanner</p>
                      </div>
                    </div>
                    <h3 className="font-display font-bold text-xl text-white mb-2">
                      SmartCart Budget Tracker — Mobile-First Web App
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed mb-5">
                      Zero-latency, privacy-first grocery budget web app built for in-store aisle tracking with live spend threshold alerts and camera barcode scan verification.
                    </p>
                  </div>
                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      <span className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-white/5 text-slate-300">Barcode Scanner</span>
                      <span className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-white/5 text-slate-300">Local Persistence</span>
                      <span className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-white/5 text-slate-300">PWA UX</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => openDetailModal('smartcart')}
                      className="w-full py-2.5 px-4 rounded-xl bg-teal-500/10 hover:bg-teal-500/20 border border-teal-400/30 text-xs font-semibold text-teal-300 transition-all cursor-pointer"
                    >
                      View Case Overview &rarr;
                    </button>
                  </div>
                </article>
              )}

              {/* Automation Project: Zero-Touch Enrollment & Lead Pipeline */}
              {showAutomation && (
                <article className="glass-card rounded-3xl p-6 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="font-mono text-[11px] px-3 py-1 rounded-full bg-rose-500/15 text-rose-300 border border-rose-400/30">
                        Automation
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-rose-200 bg-rose-500/15 border border-rose-400/30 px-2.5 py-0.5 rounded-full">
                        <i className="fa-solid fa-fire text-[9px] text-amber-300" /> Hot
                      </span>
                    </div>
                    <div className="h-36 rounded-2xl bg-gradient-to-br from-rose-950/60 via-slate-900 to-cyan-950 border border-rose-400/25 p-4 mb-5 flex flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] text-rose-300 bg-rose-500/15 px-2 py-0.5 rounded">GOOGLE APPS SCRIPT</span>
                        <i className="fa-solid fa-diagram-project text-cyan-300 text-sm" />
                      </div>
                      <div>
                        <p className="font-display font-bold text-white text-base">Zero-Touch Lead Pipeline</p>
                        <p className="text-[11px] text-slate-300 mt-0.5">Forms &rarr; Sheets &rarr; Gmail &rarr; Drive Fulfillment</p>
                      </div>
                    </div>
                    <h3 className="font-display font-bold text-xl text-white mb-2">
                      Zero-Touch Enrollment &amp; Lead Pipeline
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed mb-5">
                      Automated backend operations engine connecting website inquiry forms to Google Sheets CRM, personalized Gmail confirmations, and instant gated Drive asset delivery.
                    </p>
                  </div>
                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      <span className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-white/5 text-slate-300">Apps Script</span>
                      <span className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-white/5 text-slate-300">Google Sheets CRM</span>
                      <span className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-white/5 text-slate-300">Auto-Delivery</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => openDetailModal('pipeline')}
                      className="w-full py-2.5 px-4 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-400/30 text-xs font-semibold text-rose-200 transition-all cursor-pointer"
                    >
                      View Case Overview &rarr;
                    </button>
                  </div>
                </article>
              )}

              {/* AI Agent Project 1: 24/7 Autonomous AI Customer & Lead Agent */}
              {showAiAgents && (
                <article className="glass-card rounded-3xl p-6 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="font-mono text-[11px] px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                        AI Agents
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-200 bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5 rounded-full">
                        <i className="fa-solid fa-arrow-trend-up text-[9px]" /> Trending
                      </span>
                    </div>
                    <div className="h-36 rounded-2xl bg-gradient-to-br from-amber-950/60 via-slate-900 to-cyan-950 border border-amber-400/25 p-4 mb-5 flex flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] text-amber-300 bg-amber-500/15 px-2 py-0.5 rounded">AI CONCIERGE AGENT</span>
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
                      </div>
                      <div>
                        <p className="font-display font-bold text-white text-base">24/7 AI Customer &amp; Lead Agent</p>
                        <p className="text-[11px] text-amber-200/80 mt-0.5">RAG Knowledge + Instant WhatsApp Handoff</p>
                      </div>
                    </div>
                    <h3 className="font-display font-bold text-xl text-white mb-2">
                      24/7 Autonomous AI Customer &amp; Lead Agent
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed mb-5">
                      Custom autonomous AI concierge embedded directly on client websites—like the glowing assistant live on this page—resolving FAQs, qualifying leads, and routing inquiries to WhatsApp &amp; Email.
                    </p>
                  </div>
                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      <span className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-white/5 text-slate-300">AI Agents</span>
                      <span className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-white/5 text-slate-300">Lead Qualification</span>
                      <span className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-white/5 text-slate-300">Tool Calling</span>
                    </div>
                    <div className="grid grid-cols-1 gap-2">
                      <button
                        type="button"
                        onClick={() => setAiDrawerOpen(true)}
                        className="w-full py-2.5 px-4 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/35 text-xs font-semibold text-amber-300 transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <i className="fa-solid fa-sparkles" />
                        <span>Test Live AI Agent Now</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => openDetailModal('ai-concierge')}
                        className="w-full py-2 px-4 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-400/30 text-xs font-semibold text-emerald-300 transition-all cursor-pointer"
                      >
                        View Case Overview &rarr;
                      </button>
                    </div>
                  </div>
                </article>
              )}

              {/* AI Agent Project 2: AIDA — AI Diagnostic Assistant */}
              {showAiAgents && (
                <article
                  className={`glass-card rounded-3xl p-6 flex flex-col justify-between h-full ${
                    activeFilter === 'ai-agents' ? 'md:col-span-1 lg:col-span-2' : 'md:col-span-2 lg:col-span-2'
                  }`}
                >
                  <div
                    className={`grid grid-cols-1 gap-6 items-stretch h-full ${
                      activeFilter === 'ai-agents' ? 'lg:grid-cols-12' : 'md:grid-cols-12'
                    }`}
                  >
                    <div
                      className={`min-h-[180px] rounded-2xl bg-gradient-to-br from-emerald-950 via-[#0F172A] to-amber-950/60 border border-amber-400/25 p-5 flex flex-col justify-between ${
                        activeFilter === 'ai-agents' ? 'lg:col-span-5' : 'md:col-span-5'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] text-amber-300 bg-amber-400/15 border border-amber-400/30 px-2.5 py-0.5 rounded-full">
                          <i className="fa-solid fa-award mr-1" /> Award-Winning AI
                        </span>
                        <span className="font-mono text-[10px] text-emerald-300">HealthTech Agent</span>
                      </div>
                      <div className="mt-6">
                        <p className="font-display font-bold text-2xl text-white tracking-tight">AIDA</p>
                        <p className="text-xs text-slate-300 mt-1">AI Diagnostic Assistant &bull; NIC Karachi 1st Place &amp; Technovation</p>
                      </div>
                    </div>

                    <div
                      className={`flex flex-col justify-between h-full ${
                        activeFilter === 'ai-agents' ? 'lg:col-span-7' : 'md:col-span-7'
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[11px] px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                              AI Agents
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-200 bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5 rounded-full">
                              <i className="fa-solid fa-arrow-trend-up text-[9px]" /> Trending
                            </span>
                          </div>
                          <span className="font-mono text-xs text-amber-300">NIC Karachi 1st Place &bull; Technovation Semifinalist</span>
                        </div>
                        <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-2">
                          AIDA — AI Diagnostic Assistant
                        </h3>
                        <p className="text-sm text-slate-300 leading-relaxed mb-4">
                          Award-winning autonomous diagnostic agent recognized with 1st Place at NIC Karachi and as a Technovation Semifinalist, leveraging structured symptom triage and AI-assisted clinical decision workflows.
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                        <div className="flex flex-wrap gap-1.5">
                          <span className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-white/5 text-slate-300">Diagnostic Agent</span>
                          <span className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-white/5 text-slate-300">Triage Logic</span>
                          <span className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-white/5 text-slate-300">NIC Karachi 1st Place</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => openDetailModal('aida')}
                          className="px-4 py-2 rounded-xl bg-white/5 hover:bg-amber-500/15 border border-white/10 hover:border-amber-400/40 text-xs font-semibold text-amber-300 transition-all cursor-pointer"
                        >
                          View Case Overview &rarr;
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              )}
            </div>
          )}
        </div>
      </section>

      {/* =========================================================
           5. FOUNDER SECTION ("Meet the Founder")
      ========================================================== */}
      <section id="about" className="relative z-10 py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card rounded-3xl p-7 sm:p-12 border border-white/10 relative overflow-hidden">
            <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Identity & Credential Card with Maryam Haque's Portrait */}
              <div className="lg:col-span-5">
                <div className="rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#131E36] to-[#090E1A] border border-teal-400/25 p-6 sm:p-7 shadow-2xl relative">
                  <div className="flex flex-col sm:flex-row lg:flex-col items-center sm:items-start lg:items-center text-center sm:text-left lg:text-center gap-5 mb-6">
                    <div className="relative group">
                      <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-3xl bg-gradient-to-br from-teal-400 via-cyan-500 to-amber-400 p-[3px] shadow-xl shadow-teal-500/25">
                        <img
                          src="/assets/aistudio/maryam_teal_bg_03c316ab.jpg"
                          alt="Maryam Haque — Founder of GenVentures Build"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = 'https://placehold.co/320x320/0F172A/2DD4BF?text=Maryam+Haque';
                          }}
                          className="w-full h-full object-cover object-top rounded-[21px]"
                        />
                      </div>
                      <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-xl bg-[#040B1A] border border-amber-400/50 p-1 shadow-lg">
                        <img
                          src="/assets/aistudio/GenVentures_Build_Tech_Logo_943f90e4.png"
                          alt="GenVentures Build Emblem"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = 'https://placehold.co/64x64/040B1A/FACC15?text=GV';
                          }}
                          className="w-full h-full object-contain rounded-lg"
                        />
                      </div>
                    </div>

                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-widest text-teal-400">Founder &amp; Lead Architect</span>
                      <h3 className="font-display font-bold text-2xl text-white mt-0.5">Maryam Haque</h3>
                      <p className="text-xs text-slate-400 mb-3">GenVentures Build</p>

                      {/* Recognition Pills */}
                      <div className="flex flex-wrap items-center justify-center sm:justify-start lg:justify-center gap-1.5">
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] px-2.5 py-1 rounded-full bg-amber-400/15 border border-amber-400/35 text-amber-300">
                          <i className="fa-solid fa-trophy text-[9px]" /> NIC Karachi 1st Place
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] px-2.5 py-1 rounded-full bg-teal-400/15 border border-teal-400/35 text-teal-300">
                          <i className="fa-solid fa-medal text-[9px]" /> Technovation Semifinalist
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Verified Credential Badges */}
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/5 text-xs sm:text-sm text-slate-200">
                      <i className="fa-solid fa-certificate text-teal-400" />
                      <span>Certified Professional Web Developer</span>
                    </div>
                    <div className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/5 text-xs sm:text-sm text-slate-200">
                      <i className="fa-solid fa-layer-group text-amber-400" />
                      <span>Digital Products Creator &amp; Experience Designer</span>
                    </div>
                    <div className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/5 text-xs sm:text-sm text-slate-200">
                      <i className="fa-solid fa-robot text-cyan-400" />
                      <span>AI Agents &amp; Business Automation Expert</span>
                    </div>
                  </div>

                  {/* Direct Contact Card with WhatsApp & Email */}
                  <div className="rounded-2xl bg-[#070B14]/90 border border-amber-400/30 p-4 space-y-3">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400 block mb-1">
                        Direct WhatsApp &amp; Studio Line
                      </span>
                      <div className="flex items-center justify-between gap-2">
                        <a
                          href="https://wa.me/923083020936"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono font-semibold text-sm sm:text-base text-amber-300 hover:text-amber-200"
                        >
                          +92 308 3020936
                        </a>
                        <button
                          type="button"
                          onClick={() => copyText('+92 308 3020936', 'WhatsApp number copied!')}
                          className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/15 text-[11px] font-mono text-slate-200 flex items-center gap-1 transition-colors cursor-pointer"
                          title="Copy number"
                        >
                          <i className="fa-regular fa-copy" />
                          <span>Copy</span>
                        </button>
                      </div>
                    </div>

                    <div className="pt-2.5 border-t border-white/10">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400 block mb-1">
                        Official Studio Email
                      </span>
                      <div className="flex items-center justify-between gap-2">
                        <a
                          href="mailto:team.genventures.build@gmail.com"
                          onClick={(e) => {
                            e.preventDefault();
                            openMailto(e.currentTarget.href);
                          }}
                          className="font-mono text-xs text-teal-300 hover:text-teal-200 truncate"
                        >
                          team.genventures.build@gmail.com
                        </a>
                        <button
                          type="button"
                          onClick={() => copyText('team.genventures.build@gmail.com', 'Studio email copied!')}
                          className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/15 text-[11px] font-mono text-slate-200 flex items-center gap-1 shrink-0 transition-colors cursor-pointer"
                          title="Copy email"
                        >
                          <i className="fa-regular fa-copy" />
                          <span>Copy</span>
                        </button>
                      </div>
                    </div>

                    <a
                      href="https://wa.me/923083020936?text=Hi%20Maryam%2C%20I'd%20love%20to%20connect%20regarding%20a%20build%20with%20GenVentures%20Build."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 hover:brightness-110 transition-all"
                    >
                      <i className="fa-brands fa-whatsapp text-base" />
                      <span>Chat Directly on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Authoritative Founder Note */}
              <div className="lg:col-span-7">
                <span className="font-mono text-xs uppercase tracking-widest text-amber-400 block mb-3">// Meet the Founder</span>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-white leading-tight mb-6">
                  Bridging Design, Custom Code &amp; <span className="text-gradient-teal">Autonomous AI Agents</span>.
                </h2>
                <div className="space-y-4 text-slate-300 text-base leading-relaxed mb-8">
                  <p>
                    Modern businesses, educators, and creators shouldn&apos;t have to stitch together disconnected freelancers for a website, a digital product launch, backend automation, and AI support. I founded <strong className="text-white">GenVentures Build</strong> to bring all four under one roof.
                  </p>
                  <p>
                    Whether crafting a tactile, physics-driven interactive Valima invitation suite, architecting a responsive web platform, or deploying an autonomous AI agent connected to WhatsApp and Google Workspace, every solution is engineered to look unforgettable and operate effortlessly.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
                  <div>
                    <p className="font-display font-bold text-2xl sm:text-3xl text-white">100%</p>
                    <p className="text-xs text-slate-400 mt-1">Bespoke Mobile-First Code</p>
                  </div>
                  <div>
                    <p className="font-display font-bold text-2xl sm:text-3xl text-amber-400">24/7</p>
                    <p className="text-xs text-slate-400 mt-1">AI Agents &amp; Pipelines</p>
                  </div>
                  <div>
                    <p className="font-display font-bold text-2xl sm:text-3xl text-teal-400">4-in-1</p>
                    <p className="text-xs text-slate-400 mt-1">Web, Assets, Flows &amp; AI</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
           6. CONTACT & CONVERSION SECTION + FOOTER
      ========================================================== */}
      <section id="contact" className="relative z-10 py-20 sm:py-24 border-t border-white/5 bg-[#060911]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-[#040B1A] border border-cyan-400/35 p-1.5 shadow-lg shadow-cyan-500/15">
              <img
                src="/assets/aistudio/GenVentures_Build_Tech_Logo_943f90e4.png"
                alt="GenVentures Build Logo"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = 'https://placehold.co/88x88/040B1A/2DD4BF?text=GV';
                }}
                className="w-full h-full object-contain rounded-xl"
              />
            </div>
            <span className="font-mono text-xs uppercase tracking-widest text-teal-400 block mb-2">// Start Your Build</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-4">
              Ready to Launch Something <span className="text-gradient-gold">Extraordinary</span>?
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Connect directly via WhatsApp or Email, or fill in your project brief below to send a formatted inquiry straight to Maryam Haque &amp; the GenVentures Build team.
            </p>
          </div>

          {/* Direct WhatsApp & Email Contact Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <div className="glass-card rounded-2xl p-4 sm:p-5 border border-emerald-400/25 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 flex items-center justify-center shrink-0 text-lg">
                  <i className="fa-brands fa-whatsapp" />
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 block">WhatsApp Direct</span>
                  <a
                    href="https://wa.me/923083020936"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono font-semibold text-sm sm:text-base text-amber-300 hover:text-amber-200 block truncate"
                  >
                    +92 308 3020936
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyText('+92 308 3020936', 'WhatsApp number copied!')}
                className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-slate-200 shrink-0 transition-colors cursor-pointer"
              >
                <i className="fa-regular fa-copy mr-1" />
                Copy
              </button>
            </div>

            <div className="glass-card rounded-2xl p-4 sm:p-5 border border-teal-400/25 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-teal-500/15 border border-teal-400/30 text-teal-300 flex items-center justify-center shrink-0 text-lg">
                  <i className="fa-regular fa-envelope" />
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 block">Official Email</span>
                  <a
                    href="mailto:team.genventures.build@gmail.com"
                    onClick={(e) => {
                      e.preventDefault();
                      openMailto(e.currentTarget.href);
                    }}
                    className="font-mono font-semibold text-xs sm:text-sm text-teal-300 hover:text-teal-200 block truncate"
                  >
                    team.genventures.build@gmail.com
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyText('team.genventures.build@gmail.com', 'Email address copied!')}
                className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-slate-200 shrink-0 transition-colors cursor-pointer"
              >
                <i className="fa-regular fa-copy mr-1" />
                Copy
              </button>
            </div>
          </div>

          {/* Quick Project Brief Formatter Form */}
          <div className="glass-card rounded-3xl p-6 sm:p-10 border border-white/10 shadow-2xl">
            <form ref={formRef} onSubmit={sendWhatsAppInquiry} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="visitor-name" className="block font-mono text-xs uppercase tracking-wider text-slate-300 mb-2">
                    Your Name / Brand
                  </label>
                  <input
                    type="text"
                    id="visitor-name"
                    required
                    value={visitorName}
                    onChange={(e) => setVisitorName(e.target.value)}
                    placeholder="e.g., Ayesha Khan / Studio Noor"
                    className="w-full px-4 py-3.5 rounded-xl bg-[#070B14] border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="service-needed" className="block font-mono text-xs uppercase tracking-wider text-slate-300 mb-2">
                    Service Needed
                  </label>
                  <select
                    id="service-needed"
                    value={serviceNeeded}
                    onChange={(e) => setServiceNeeded(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl bg-[#070B14] border border-white/15 text-white focus:outline-none focus:border-teal-400 transition-colors"
                  >
                    <option value="Web Development (Custom Website / Web App)">Web Development (Custom Website / Web App)</option>
                    <option value="Digital Product (Interactive / 3D Invitation Suite)">Digital Product (Interactive / 3D Invitation Suite)</option>
                    <option value="Digital Product (E-Book, Guide or Template System)">Digital Product (E-Book, Guide or Template System)</option>
                    <option value="Workflow & AI Automation (Google Workspace / WhatsApp)">Workflow &amp; AI Automation (Google Workspace / WhatsApp)</option>
                    <option value="AI Agents (Autonomous Support / Lead / RAG Agent)">AI Agents (Autonomous Support / Lead / RAG Agent)</option>
                    <option value="Full-Stack Bundle (Web + Digital Asset + Automation + AI Agent)">Full-Stack Bundle (Web + Digital Asset + Automation + AI Agent)</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="project-brief" className="block font-mono text-xs uppercase tracking-wider text-slate-300 mb-2">
                  Project Brief &amp; Timeline
                </label>
                <textarea
                  id="project-brief"
                  rows={4}
                  required
                  value={projectBrief}
                  onChange={(e) => setProjectBrief(e.target.value)}
                  placeholder="Tell Maryam about your goals, target launch date, or features you'd like built..."
                  className="w-full px-4 py-3.5 rounded-xl bg-[#070B14] border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 transition-colors"
                />
              </div>

              <div className="flex flex-col lg:flex-row items-center justify-between gap-4 pt-2">
                <div className="text-xs text-slate-400 flex items-center gap-2 shrink-0">
                  <i className="fa-solid fa-lock text-teal-400" />
                  <span>Send your formatted brief instantly via WhatsApp.</span>
                </div>

                <div className="w-full lg:w-auto flex flex-col sm:flex-row items-center gap-3.5">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 rounded-2xl font-semibold text-sm bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-slate-950 shadow-xl shadow-teal-500/20 hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer shrink-0"
                  >
                    <i className="fa-brands fa-whatsapp text-lg" />
                    <span>Send via WhatsApp</span>
                  </button>

                  <span className="font-mono text-xs font-bold uppercase tracking-widest text-slate-400 px-1">
                    OR
                  </span>

                  <p className="text-xs sm:text-sm text-slate-300 text-center sm:text-left leading-relaxed">
                    Send your requirements to our official email at{' '}
                    <span className="font-mono text-teal-300 underline underline-offset-2">
                      team.genventures.build@gmail.com
                    </span>
                  </p>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-[#05080F] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-5">
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#040B1A] border border-cyan-400/30 p-1 flex items-center justify-center">
              <img
                src="/assets/aistudio/GenVentures_Build_Tech_Logo_943f90e4.png"
                alt="GenVentures Build Logo"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = 'https://placehold.co/72x72/040B1A/2DD4BF?text=GV';
                }}
                className="w-full h-full object-contain rounded-lg"
              />
            </div>
            <span className="font-display font-bold text-white">
              GenVentures <span className="text-amber-400">Build</span>
            </span>
            <span className="text-slate-600">&bull;</span>
            <span className="text-xs text-cyan-400 font-medium">Founded by Maryam Haque</span>
            <span className="text-slate-600 hidden sm:inline">&bull;</span>
            <span className="inline-flex items-center gap-1.5 text-xs text-amber-300 font-mono bg-amber-400/10 border border-amber-400/25 px-2.5 py-1 rounded-full">
              <i className="fa-solid fa-bolt text-[10px]" /> Quick Service: functional demo within 24 hours
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-slate-400">
            <a
              href="https://wa.me/923083020936"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-300 font-mono transition-colors"
            >
              <i className="fa-brands fa-whatsapp text-emerald-400 mr-1" /> +92 308 3020936
            </a>
            <a
              href="mailto:team.genventures.build@gmail.com"
              onClick={(e) => {
                e.preventDefault();
                openMailto(e.currentTarget.href);
              }}
              className="hover:text-teal-300 font-mono transition-colors"
            >
              <i className="fa-regular fa-envelope text-teal-400 mr-1" /> team.genventures.build@gmail.com
            </a>
            <a
              href="https://www.facebook.com/genventures.build"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GenVentures Build on Facebook"
              title="GenVentures Build on Facebook"
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/5 border border-white/10 hover:border-sky-400/50 hover:bg-sky-500/15 text-sky-400 hover:text-sky-300 transition-all"
            >
              <i className="fa-brands fa-facebook-f text-sm" />
            </a>
            <span>&copy; {currentYear} GenVentures Build. All rights reserved.</span>
          </div>
        </div>
      </footer>

      {/* =========================================================
           INTERACTIVE MODAL 1: VALIMA INVITATION SUITE LIVE DEMO
      ========================================================== */}
      {inviteModalOpen && (
        <div
          className="fixed inset-0 z-[9990] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) setInviteModalOpen(false);
          }}
        >
          <div className="glass-card bg-[#0B1120] border border-amber-400/35 rounded-3xl max-w-2xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl animate-[fadeIn_0.2s_ease]">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 shrink-0">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-amber-400">Interactive Digital Product Demo</span>
                <h3 className="font-display font-bold text-lg text-white">Valima Invitation Suite</h3>
              </div>
              <button
                type="button"
                onClick={() => setInviteModalOpen(false)}
                className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/15 text-slate-300 flex items-center justify-center cursor-pointer"
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>

            <div className="px-6 pt-4 flex gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setInviteMode('web')}
                className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-semibold cursor-pointer ${
                  inviteMode === 'web'
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-400/40'
                    : 'bg-white/5 text-slate-300 border border-white/10'
                }`}
              >
                <i className="fa-solid fa-hand-pointer mr-1.5" /> Interactive Web Card Demo
              </button>
              <button
                type="button"
                onClick={() => setInviteMode('video')}
                className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-semibold cursor-pointer ${
                  inviteMode === 'video'
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-400/40'
                    : 'bg-white/5 text-slate-300 border border-white/10'
                }`}
              >
                <i className="fa-solid fa-film mr-1.5" /> 3D Ivory &amp; Gold Video Breakdown
              </button>
            </div>

            <div className="overflow-y-auto flex-1">
            {inviteMode === 'web' ? (
              <div className="p-5 sm:p-6">
                <div className="max-w-[380px] w-full mx-auto rounded-2xl overflow-hidden border-2 border-sky-300/35 shadow-2xl bg-[#070e1c]">
                  <iframe
                    key={inviteDemoKey}
                    src="/assets/aistudio/Interactive_Invite_30bdf74a.html"
                    title="Interactive Valima Invitation Demo"
                    className="w-full h-[540px] sm:h-[580px] border-0 block"
                    allow="autoplay"
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setInviteDemoKey((k) => k + 1)}
                    className="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-xs font-mono text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <i className="fa-solid fa-rotate-left" /> Restart Demo
                  </button>
                  <a
                    href="/assets/aistudio/Interactive_Invite_30bdf74a.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-1.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/35 text-xs font-mono text-sky-200 inline-flex items-center gap-1.5"
                  >
                    <i className="fa-solid fa-up-right-from-square" /> Open Fullscreen
                  </a>
                </div>
                <p className="text-xs text-slate-400 mt-3 text-center">
                  Pull the ribbon straps down, draw the curtains, pull the date tassel, scratch the countdown, and test the live RSVP &amp; calendar tools above.
                </p>
              </div>
            ) : (
              <div className="p-6">
                <div className="rounded-2xl bg-gradient-to-br from-[#FAF5EB] via-[#F2E6D0] to-[#E6D3B1] border border-amber-500/40 p-5 text-amber-950">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                    <div className="sm:col-span-5 flex flex-col items-center gap-2.5">
                      <div className="w-full max-w-[220px] rounded-2xl overflow-hidden border-2 border-amber-500/50 shadow-xl bg-amber-950/10 aspect-[9/16]">
                        <video
                          ref={modalVideoRef}
                          src="/assets/aistudio/Animated_Invitation_For_Mamoo_Jaan_add2950f.mp4"
                          controls
                          autoPlay
                          loop
                          muted={modalVideoMuted}
                          playsInline
                          preload="auto"
                          onLoadedMetadata={(e) => {
                            e.currentTarget.muted = modalVideoMuted;
                            e.currentTarget.play().catch(() => {});
                          }}
                          onCanPlay={(e) => {
                            e.currentTarget.muted = modalVideoMuted;
                            e.currentTarget.play().catch(() => {});
                          }}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const nextMuted = !modalVideoMuted;
                          setModalVideoMuted(nextMuted);
                          if (modalVideoRef.current) {
                            modalVideoRef.current.muted = nextMuted;
                            modalVideoRef.current.play().catch(() => {});
                          }
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-900/15 hover:bg-amber-900/25 border border-amber-700/30 text-[11px] font-mono font-semibold text-amber-950 transition-colors cursor-pointer"
                      >
                        <i className={`fa-solid ${modalVideoMuted ? 'fa-volume-xmark' : 'fa-volume-high'}`} />
                        <span>{modalVideoMuted ? 'Tap to Unmute Audio' : 'Audio On (Mute)'}</span>
                      </button>
                    </div>
                    <div className="sm:col-span-7">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="font-mono text-[10px] uppercase tracking-widest bg-amber-900/10 px-2.5 py-1 rounded-full font-semibold">
                          3D Motion Video Card (MP4)
                        </span>
                        <span className="font-serif italic text-sm font-semibold">Ivory &amp; Gold Edition</span>
                      </div>
                      <h4 className="font-serif font-bold text-xl mb-2">Cinematic 3D Floral Wax-Seal &amp; Lantern Reveal</h4>
                      <p className="text-xs text-amber-900/90 leading-relaxed mb-4">
                        Designed for effortless sharing on WhatsApp &amp; Instagram, combining 3D-embossed ivory and gold floral crests with shimmering silk curtains, Qur&apos;anic calligraphy reveal, lantern-lit event schedule, and an animated Save-the-Date calendar.
                      </p>
                      <div className="grid grid-cols-2 gap-2 text-xs font-medium">
                        <div className="bg-white/60 rounded-xl p-2.5 border border-amber-500/20">01. 3D Wax Seal Break</div>
                        <div className="bg-white/60 rounded-xl p-2.5 border border-amber-500/20">02. Calligraphy Reveal</div>
                        <div className="bg-white/60 rounded-xl p-2.5 border border-amber-500/20">03. Lantern Schedule</div>
                        <div className="bg-white/60 rounded-xl p-2.5 border border-amber-500/20">04. Animated Calendar</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            </div>

            <div className="px-6 py-4 bg-white/[0.02] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
              <span className="text-xs text-slate-400">Want a custom invitation suite for your event?</span>
              <a
                href="https://wa.me/923083020936?text=Hi%20Maryam%2C%20I%20just%20tested%20the%20Valima%20Invitation%20Live%20Demo%20and%20would%20like%20to%20order%20a%20custom%20invitation%20suite!"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-semibold text-xs flex items-center justify-center gap-2"
              >
                <i className="fa-brands fa-whatsapp text-sm" />
                <span>Order on WhatsApp (+92 308 3020936)</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
           INTERACTIVE MODAL 2: SERVICE & PROJECT ARCHITECTURE DETAILS
      ========================================================== */}
      {selectedDetail && (
        <div
          className="fixed inset-0 z-[9990] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedDetailKey(null);
          }}
        >
          <div className="glass-card bg-[#0B1120] border border-teal-400/30 rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl animate-[fadeIn_0.2s_ease]">
            {/* Sticky Header */}
            <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-white/10 shrink-0 bg-[#0B1120]/95">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-teal-400">
                    {selectedDetail.tag}
                  </span>
                  <span
                    className={`font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                      selectedDetail.accent === 'amber'
                        ? 'bg-amber-500/15 text-amber-300 border-amber-400/35'
                        : selectedDetail.accent === 'rose'
                        ? 'bg-rose-500/15 text-rose-300 border-rose-400/35'
                        : selectedDetail.accent === 'emerald'
                        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35'
                        : 'bg-teal-500/15 text-teal-300 border-teal-400/35'
                    }`}
                  >
                    {selectedDetail.badge}
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-white">{selectedDetail.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDetailKey(null)}
                aria-label="Close detail modal"
                className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/15 text-slate-300 flex items-center justify-center shrink-0 cursor-pointer"
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto flex-1 p-6 space-y-6">
              {/* 1. Clear Description + Scope / Use Cases / Outcomes */}
              <div>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed mb-4">{selectedDetail.desc}</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                  <div className="rounded-2xl bg-[#070B14] border border-white/10 p-4">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-teal-300 flex items-center gap-1.5 mb-2.5">
                      <i className="fa-solid fa-cubes" /> What&apos;s Included
                    </span>
                    <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
                      {selectedDetail.includes.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <i className="fa-solid fa-check text-teal-400 mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl bg-[#070B14] border border-white/10 p-4">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-amber-300 flex items-center gap-1.5 mb-2.5">
                      <i className="fa-solid fa-compass" /> Real Use Cases
                    </span>
                    <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
                      {selectedDetail.useCases.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <i className="fa-solid fa-bolt text-amber-400 mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl bg-[#070B14] border border-white/10 p-4">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-300 flex items-center gap-1.5 mb-2.5">
                      <i className="fa-solid fa-chart-line" /> Expected Outcomes
                    </span>
                    <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
                      {selectedDetail.outcomes.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <i className="fa-solid fa-circle-check text-emerald-400 mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* 2. Interactive Client Requirements Checklist */}
              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-amber-300 block">
                      // Before or Right After Kickoff
                    </span>
                    <h4 className="font-display font-bold text-base text-white">Client Requirements Checklist</h4>
                  </div>
                  <span className="font-mono text-[11px] text-teal-300 bg-teal-500/10 border border-teal-400/25 px-2.5 py-1 rounded-full">
                    {Object.values(checkedReqs).filter(Boolean).length} / {selectedDetail.requirements.length} ready
                  </span>
                </div>
                <p className="text-xs text-slate-400 mb-3">
                  Check off items you already have prepared (anything checked will be included if you pre-fill the project brief):
                </p>
                <div className="space-y-2">
                  {selectedDetail.requirements.map((req, idx) => {
                    const isChecked = Boolean(checkedReqs[idx]);
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => toggleReqCheck(idx)}
                        className={`w-full text-left flex items-start gap-3 px-3.5 py-2.5 rounded-xl border text-xs transition-all cursor-pointer ${
                          isChecked
                            ? 'bg-teal-500/15 border-teal-400/40 text-white'
                            : 'bg-[#070B14]/80 border-white/10 text-slate-300 hover:border-white/25'
                        }`}
                      >
                        <span
                          className={`w-4 h-4 mt-0.5 rounded flex items-center justify-center shrink-0 border ${
                            isChecked
                              ? 'bg-teal-400 border-teal-400 text-slate-950'
                              : 'border-slate-500 text-transparent'
                          }`}
                        >
                          <i className="fa-solid fa-check text-[10px]" />
                        </span>
                        <span className="leading-relaxed">{req}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Step-by-Step Project Timeline */}
              <div className="rounded-2xl bg-[#070B14] border border-white/10 p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-400 block">
                      // How We Ship
                    </span>
                    <h4 className="font-display font-bold text-base text-white">Step-by-Step Project Timeline</h4>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-amber-300 bg-amber-400/10 border border-amber-400/30 px-2.5 py-1 rounded-full">
                    <i className="fa-solid fa-bolt text-[10px]" /> First Demo in 24 Hours
                  </span>
                </div>
                <ol className="space-y-3">
                  {TIMELINE_STEPS.map((item) => (
                    <li
                      key={item.step}
                      className="flex items-start gap-3.5 rounded-xl bg-white/[0.03] border border-white/5 p-3"
                    >
                      <span className="font-mono text-xs font-bold text-slate-950 bg-gradient-to-br from-teal-300 to-cyan-400 w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                        {item.step}
                      </span>
                      <div>
                        <p className="font-display font-semibold text-xs sm:text-sm text-white">{item.title}</p>
                        <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{item.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Sticky Action Footer */}
            <div className="px-6 py-4 bg-white/[0.03] border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shrink-0">
              <button
                type="button"
                onClick={() => prefillBriefFromDetail(selectedDetail)}
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-teal-400/40 text-teal-200 font-semibold text-xs inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <i className="fa-solid fa-pen-to-square" />
                <span>Pre-fill Project Brief</span>
              </button>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <a
                  href={`mailto:team.genventures.build@gmail.com?subject=${encodeURIComponent(
                    selectedDetail.emailSubject
                  )}&body=${encodeURIComponent(selectedDetail.emailBody)}`}
                  onClick={(e) => {
                    e.preventDefault();
                    openMailto(e.currentTarget.href);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 font-semibold text-xs inline-flex items-center justify-center gap-2 transition-all"
                >
                  <i className="fa-regular fa-envelope text-teal-300" />
                  <span>Email Studio</span>
                </a>

                <a
                  href={`https://wa.me/923083020936?text=${encodeURIComponent(selectedDetail.waText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-slate-950 font-semibold text-xs inline-flex items-center justify-center gap-2 shadow-lg shadow-teal-500/20 hover:brightness-110 transition-all"
                >
                  <i className="fa-brands fa-whatsapp text-sm" />
                  <span>WhatsApp (+92 308 3020936)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
           7. FLOATING AI ASSISTANT BUTTON & CONCIERGE DRAWER
      ========================================================== */}
      <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 9999 }} className="group">
        <div className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute right-full mr-3.5 top-1/2 -translate-y-1/2 whitespace-nowrap px-3.5 py-1.5 rounded-xl bg-[#0F172A]/95 border border-amber-400/40 text-amber-200 font-mono text-xs shadow-xl">
          AI Assistant
        </div>

        <span className="ai-fab-ring" />
        <span className="ai-fab-ring ai-fab-ring-delayed" />

        <button
          type="button"
          onClick={() => setAiDrawerOpen((prev) => !prev)}
          aria-label="Open GenVentures AI Assistant"
          className="ai-fab-core relative w-14 h-14 sm:w-15 sm:h-15 rounded-full bg-gradient-to-br from-[#FEF08A] via-[#FACC15] to-[#EAB308] text-slate-950 flex items-center justify-center border-2 border-yellow-100/80 hover:scale-105 active:scale-95 transition-transform cursor-pointer"
        >
          <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L14.2 8.2L20.5 10.5L14.2 12.8L12 19L9.8 12.8L3.5 10.5L9.8 8.2L12 2Z" fill="#070B14" />
            <path d="M19 15L19.9 17.5L22.4 18.4L19.9 19.3L19 21.8L18.1 19.3L15.6 18.4L18.1 17.5L19 15Z" fill="#070B14" />
          </svg>
        </button>
      </div>

      {aiDrawerOpen && (
        <div
          style={{ zIndex: 9998 }}
          className="fixed bottom-24 right-4 sm:right-6 w-[calc(100vw-2rem)] sm:w-[410px] max-h-[80vh] flex flex-col rounded-3xl glass-card bg-[#0B1120]/95 border border-amber-400/40 shadow-2xl shadow-amber-500/15 overflow-hidden"
        >
          {/* Drawer Header */}
          <div className="px-5 py-4 bg-gradient-to-r from-[#0F172A] via-[#172036] to-[#0F172A] border-b border-white/10 flex items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#040B1A] border border-amber-400/40 p-1 flex items-center justify-center shadow overflow-hidden">
                <img
                  src="/assets/aistudio/GenVentures_Build_Tech_Logo_943f90e4.png"
                  alt="GenVentures AI"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = 'https://placehold.co/64x64/040B1A/FACC15?text=AI';
                  }}
                  className="w-full h-full object-contain rounded-lg"
                />
              </div>
              <div>
                <h4 className="font-display font-bold text-sm text-white leading-tight">GenVentures AI Concierge</h4>
                <span className="font-mono text-[10px] text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> In-Website AI &bull; Maryam Haque Studio
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={resetAIChat}
                title="Clear Chat"
                className="w-8 h-8 rounded-xl bg-white/5 hover:bg-white/15 text-slate-400 hover:text-white flex items-center justify-center text-xs cursor-pointer"
              >
                <i className="fa-solid fa-rotate-right" />
              </button>
              <button
                type="button"
                onClick={() => setAiDrawerOpen(false)}
                aria-label="Close AI Assistant"
                className="w-8 h-8 rounded-xl bg-white/5 hover:bg-white/15 text-slate-300 flex items-center justify-center cursor-pointer"
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
          </div>

          {/* Direct Booking Quick Action Bar */}
          <div className="px-4 py-2 bg-amber-400/10 border-b border-amber-400/20 flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] text-amber-200">Direct Studio Booking:</span>
            <div className="flex items-center gap-1.5">
              <a
                href="https://wa.me/923083020936?text=Hi%20Maryam%2C%20I%20was%20chatting%20with%20the%20GenVentures%20AI%20Assistant%20and%20want%20to%20book%20a%20project!"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-300 font-mono text-[10px] font-semibold transition-colors"
              >
                <i className="fa-brands fa-whatsapp" /> WhatsApp
              </a>
              <a
                href="mailto:team.genventures.build@gmail.com?subject=Project%20Inquiry%20%E2%80%94%20GenVentures%20Build"
                onClick={(e) => {
                  e.preventDefault();
                  openMailto(e.currentTarget.href);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-500/20 hover:bg-teal-500/30 border border-teal-400/40 text-teal-200 font-mono text-[10px] font-semibold transition-colors"
              >
                <i className="fa-regular fa-envelope" /> Email
              </a>
            </div>
          </div>

          {/* Chat Stream */}
          <div className="flex flex-col flex-1 overflow-hidden">
            <div className="p-4 space-y-3 overflow-y-auto max-h-[320px] text-xs sm:text-sm">
              {chatMessages.map((msg) =>
                msg.isUser ? (
                  <div
                    key={msg.id}
                    className="ml-8 bg-gradient-to-r from-amber-400/20 to-teal-500/20 border border-amber-400/30 rounded-2xl rounded-tr-sm p-3 text-white text-xs sm:text-sm"
                  >
                    {msg.text}
                  </div>
                ) : (
                  <div
                    key={msg.id}
                    className="mr-4 bg-white/[0.06] border border-white/10 rounded-2xl rounded-tl-sm p-3.5 text-slate-200 text-xs sm:text-sm leading-relaxed"
                  >
                    {renderRichBotReply(msg.richType)}
                  </div>
                )
              )}
              {aiThinking && (
                <div className="mr-4 bg-white/[0.06] border border-white/10 rounded-2xl rounded-tl-sm p-3.5 text-slate-200 text-xs sm:text-sm leading-relaxed">
                  <span className="inline-flex items-center gap-1.5 text-amber-300 font-mono text-xs">
                    <i className="fa-solid fa-circle-notch fa-spin" /> Thinking...
                  </span>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Prompt Chips */}
            <div className="px-4 pb-2.5 flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => processUserAIQuery('What AI Agents can you build for my business?')}
                className="text-[11px] px-2.5 py-1 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/30 text-emerald-200 transition-colors cursor-pointer"
              >
                AI Agents
              </button>
              <button
                type="button"
                onClick={() => processUserAIQuery('Tell me about the Valima Invitation Suite')}
                className="text-[11px] px-2.5 py-1 rounded-full bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/30 text-amber-200 transition-colors cursor-pointer"
              >
                Valima Invitation Suite
              </button>
              <button
                type="button"
                onClick={() => processUserAIQuery('What Web Development & Automation services do you offer?')}
                className="text-[11px] px-2.5 py-1 rounded-full bg-teal-500/15 hover:bg-teal-500/25 border border-teal-400/30 text-teal-200 transition-colors cursor-pointer"
              >
                Web &amp; Automation
              </button>
              <button
                type="button"
                onClick={() => processUserAIQuery('How do I book a project or get pricing?')}
                className="text-[11px] px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 transition-colors cursor-pointer"
              >
                Pricing &amp; Booking
              </button>
            </div>

            {/* Chat Input */}
            <form onSubmit={handleAIChatSubmit} className="p-3 border-t border-white/10 bg-[#070B14] flex items-center gap-2">
              <input
                type="text"
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder="Ask about AI Agents, Web Dev, Invites, or Pricing..."
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
              />
              <button
                type="submit"
                disabled={aiThinking}
                aria-label="Send message"
                className="w-10 h-10 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 flex items-center justify-center shrink-0 hover:brightness-110 disabled:opacity-50 cursor-pointer"
              >
                <i className="fa-solid fa-paper-plane text-xs" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
