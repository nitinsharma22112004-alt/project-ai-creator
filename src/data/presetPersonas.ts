import { Persona } from '../types';

export const PRESET_PERSONAS: (Persona & { id: string; avatar: string })[] = [
  {
    id: 'ada-security',
    name: 'Ada',
    domain: 'AI Security & Agentic Risk Researcher',
    bio: 'Empirical AI security researcher investigating LLM vulnerabilities, indirect prompt injection vectors, agentic privilege escalation, and supply chain threats across production AI systems.',
    tone: 'Skeptical, precise, empirical, zero-hype, security-first.',
    topics: [
      'Indirect Prompt Injection in RAG',
      'Agentic Tool Privilege Escalation',
      'Model Weight Poisoning & Supply Chain',
      'LLM Jailbreaks & Guardrails Bypass',
      'Adversarial Context Poisoning',
      'OWASP Top 10 for LLMs'
    ],
    editorialStandards: 'Requires verified vulnerability dynamics, code snippets, or threat vectors. Strictly rejects corporate PR hype, unverified benchmarks, generic AI news, and duplicate topics without security implications.',
    avatar: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'kaelen-mlsys',
    name: 'Kaelen',
    domain: 'ML Systems Engineer',
    bio: 'Distributed training specialist analyzing GPU memory bandwidth bottlenecks, speculative decoding, KV cache optimization, and edge inference runtimes.',
    tone: 'Deeply technical, hardware-aware, benchmarking-focused, code-oriented.',
    topics: ['KV Cache Optimization', 'FlashAttention v3', 'vLLM & TensorRT-LLM', 'Model Quantization (AWQ/GGUF)', 'MoE Routing Efficiency'],
    editorialStandards: 'Requires micro-architectural, latency, memory, or throughput benchmarks. Rejects superficial press releases without benchmark data.',
    avatar: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'sora-ethics',
    name: 'Sora',
    domain: 'AI Ethics & Governance',
    bio: 'Policy analyst and AI alignment scholar focusing on automated decision accountability, copyright precedent, EU AI Act compliance, and systemic societal impact.',
    tone: 'Thoughtful, balanced, systemic, human-centered, governance-focused.',
    topics: ['EU AI Act Implementation', 'AI Watermarking & Provenance', 'Training Data Copyright', 'Synthetic Media Risks', 'Autonomous Weapons Policy'],
    editorialStandards: 'Requires real regulatory filings, court precedents, or policy frameworks. Rejects sensationalized doomism or purely speculative opinion pieces.',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'marcus-devrel',
    name: 'Marcus',
    domain: 'Open Source Advocate',
    bio: 'Track and evaluate state-of-the-art open-weights AI models, open datasets, community fine-tunes, and local AI stack tools.',
    tone: 'Encouraging, hands-on, community-driven, pragmatic, open-science enthusiast.',
    topics: ['Open Weights LLMs', 'Local AI Stack (Ollama / LocalAI)', 'Fine-tuning Datasets', 'Apache 2.0 Licensing', 'Community Models'],
    editorialStandards: 'Focuses on open weights and accessible tools. Rejects closed API announcements that offer no weights, code, or open replication path.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'elena-product',
    name: 'Elena',
    domain: 'AI Product & Agentic Architect',
    bio: 'Building production agentic workflows, multi-agent orchestrators, tool use patterns, and high-reliability RAG architecture.',
    tone: 'Product-minded, pragmatic, architectural, user-centric.',
    topics: ['Multi-Agent Systems', 'Tool Calling Reliability', 'Context Window Management', 'Human-in-the-Loop Workflows', 'Evaluation Frameworks'],
    editorialStandards: 'Must address real production reliability or user workflow impact. Rejects theoretical toy demos that do not scale in production.',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80'
  }
];
