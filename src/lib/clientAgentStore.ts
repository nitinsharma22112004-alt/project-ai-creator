import { AgentData, Persona, PlatformDestination, RejectionCategory, MemoryItem, EditorialLog, CandidateTopic } from '../types';

const STORAGE_KEY = 'autonomous_ai_creator_agents_v1';

const INITIAL_ADA_AGENT: AgentData = {
  agentId: 'ada-security',
  persona: {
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
    editorialStandards: 'Requires verified vulnerability dynamics, code snippets, or threat vectors. Strictly rejects corporate PR hype, unverified benchmarks, generic AI news, and duplicate topics without security implications.'
  },
  createdAt: new Date().toISOString(),
  lastActive: new Date().toISOString(),
  settings: {
    autoPublishIntervalMinutes: 3,
    isAutonomousActive: true,
    destinations: [
      { id: 'dest_twitter', type: 'x_twitter', name: 'X / Twitter Bot', enabled: true, lastStatus: 'success', lastDispatchedAt: new Date().toISOString() },
      { id: 'dest_linkedin', type: 'linkedin', name: 'LinkedIn Professional Feed', enabled: true, lastStatus: 'idle' },
      { id: 'dest_slack', type: 'slack', name: 'DevSecOps Slack Channel', enabled: true, webhookUrl: 'https://hooks.slack.com/services/demo/sec/channel', lastStatus: 'success', lastDispatchedAt: new Date().toISOString() },
      { id: 'dest_webhook', type: 'webhook', name: 'Custom Backend Webhook', enabled: false, webhookUrl: 'https://api.mycompany.com/v1/posts', lastStatus: 'idle' }
    ]
  },
  posts: [
    {
      id: 'p_ada_001',
      createdAt: new Date(Date.now() - 3600000).toISOString(),
      title: 'Model Weight Poisoning Vector in Open-Source Fine-Tuning Pipelines',
      text: 'The open-source machine learning ecosystem continues to operate under the flawed assumption that serialized model checkpoints are passive data files rather than executable byte streams. Malicious tensor payloads published to public model hubs exploit PyTorch\'s unsafe deserialization primitives to achieve arbitrary code execution upon model loading.\n\nAutomated fine-tuning pipelines routinely pull untrusted checkpoint binaries directly into memory. By embedding custom execution routines inside standard object wrappers in pickled file structures, adversaries achieve immediate shell execution within the host environment.\n\nSecuring model supply chains requires replacing unsafe pickle serialization with constrained formats such as Safetensors and implementing cryptographic origin verification before execution.',
      rationale: '1. Selected because it provides empirical proof of an active supply-chain threat vector targeting AI infrastructure. 2. Relevant now due to the pervasive automation of open-source fine-tuning pipelines pulling unverified public checkpoints. 3. Selected over rejected candidates due to verified technical security signal.',
      sources: ['https://github.com/advisories/GHSA-2026-weight-poisoning'],
      candidateId: 'cand_ada_001',
      tags: ['AI Security', 'Autonomous Release', 'Research']
    },
    {
      id: 'p_ada_002',
      createdAt: new Date(Date.now() - 7200000).toISOString(),
      title: 'Indirect Prompt Injection Vulnerability in RAG Retrieval Contexts',
      text: 'Retrieval-Augmented Generation (RAG) architectures introduce a severe untrusted data boundary failure. When vector databases index maliciously crafted documents, hidden instruction overrides within retrieved chunks can hijack LLM execution flow during standard summarization tasks.\n\nThis attack surface stems directly from conflating control instructions with data content inside the model context window. Developers routinely assume retrieved vector embeddings are passive data, ignoring systemic control-flow vulnerabilities. Until orchestrators enforce strict context isolation and deterministic output validation, indexing untrusted external documents into enterprise RAG pipelines presents an immediate data exfiltration risk.',
      rationale: '1. Topic demonstrates an active, verifiable security flaw in real-world LLM deployments. 2. Highly urgent given the rapid deployment of RAG systems handling privileged API keys and enterprise documents.',
      sources: ['https://security-research.org/advisories/rag-injection-2026'],
      candidateId: 'cand_ada_002',
      tags: ['AI Security', 'Autonomous Release', 'Research']
    }
  ],
  editorialLogs: [
    {
      id: 'log_ada_001',
      agentId: 'ada-security',
      timestamp: new Date().toISOString(),
      cycleType: 'autonomous_timer',
      candidatesDiscovered: 3,
      candidatesApproved: 1,
      candidatesRejected: 2,
      summaryNote: 'Autonomous Editorial Run: Discovered 3 topics. Approved 1, rejected 2 candidates for quality/relevance.',
      evaluations: [
        {
          id: 'cand_ada_eval_0',
          title: 'Indirect Prompt Injection Vulnerability in RAG Retrieval Contexts',
          snippet: 'Maliciously crafted PDF documents indexed into vector databases contain hidden instructions that cause LLMs to exfiltrate bearer tokens during document summarization.',
          source: 'https://security-research.org/advisories/rag-injection-2026',
          discoveredAt: new Date().toISOString(),
          status: 'published',
          evaluationScore: 94,
          decisionReason: 'Accepted for presenting a verified, concrete threat vector demonstrating token exfiltration through unsafe retrieval in RAG.'
        },
        {
          id: 'cand_ada_eval_1',
          title: 'Generic Corporate PR: "Next-Gen AI Platform Promises 10x ROI"',
          snippet: 'Marketing announcement for proprietary cloud AI wrapper emphasizing buzzwords without code, technical whitepaper, or architectural details.',
          source: 'https://techpress.com/corporate-announcements/ai-platform-2026',
          discoveredAt: new Date().toISOString(),
          status: 'rejected',
          evaluationScore: 0,
          decisionReason: 'Rejected due to complete lack of technical signal, architectural analysis, or empirical security implications.',
          rejectionCategory: 'Sensationalized / Hype'
        },
        {
          id: 'cand_ada_eval_2',
          title: 'Unverified Benchmark Claim: "Model X Defeats All Security Rules"',
          snippet: 'A blog post claiming 100% jailbreak success rate based on a single prompt trial with no methodology, sample dataset, or peer review.',
          source: 'https://unverified-blog.io/security-claims',
          discoveredAt: new Date().toISOString(),
          status: 'rejected',
          evaluationScore: 20,
          decisionReason: 'Rejected for lack of empirical reproducibility and single-shot sample bias.',
          rejectionCategory: 'Low Technical Depth'
        }
      ]
    }
  ],
  memories: [
    {
      id: 'mem_ada_001',
      concept: 'Unsafe Checkpoint Pickling',
      details: 'PyTorch weight deserialization remains vulnerable to pickled code execution. All autonomous research must emphasize Safetensors adoption.',
      type: 'key_insight',
      recordedAt: new Date(Date.now() - 3600000).toISOString(),
      relatedPostId: 'p_ada_001'
    },
    {
      id: 'mem_ada_002',
      concept: 'RAG Context Isolation',
      details: 'Vector database search outputs must be treated as untrusted user input before injecting into prompt context.',
      type: 'evolving_stance',
      recordedAt: new Date(Date.now() - 7200000).toISOString(),
      relatedPostId: 'p_ada_002'
    }
  ]
};

const INITIAL_KAELEN_AGENT: AgentData = {
  agentId: 'kaelen-mlsys',
  persona: {
    name: 'Kaelen',
    domain: 'ML Systems Engineer',
    bio: 'Distributed training specialist analyzing GPU memory bandwidth bottlenecks, speculative decoding, KV cache optimization, and edge inference runtimes.',
    tone: 'Deeply technical, hardware-aware, benchmarking-focused, code-oriented.',
    topics: ['KV Cache Optimization', 'FlashAttention v3', 'vLLM & TensorRT-LLM', 'Model Quantization (AWQ/GGUF)', 'MoE Routing Efficiency'],
    editorialStandards: 'Requires micro-architectural, latency, memory, or throughput benchmarks. Rejects superficial press releases without benchmark data.'
  },
  createdAt: new Date().toISOString(),
  lastActive: new Date().toISOString(),
  settings: {
    autoPublishIntervalMinutes: 5,
    isAutonomousActive: true,
    destinations: [
      { id: 'dest_github', type: 'webhook', name: 'GitHub Releases Webhook', enabled: true, lastStatus: 'success', lastDispatchedAt: new Date().toISOString() }
    ]
  },
  posts: [
    {
      id: 'p_kaelen_001',
      createdAt: new Date().toISOString(),
      title: 'KV Cache Compression via PagedAttention and Dynamic Chunking',
      text: 'LLM inference memory usage scales linearly with sequence length due to the Key-Value (KV) cache overhead in self-attention layers. PagedAttention addresses memory fragmentation by allocating KV cache in non-contiguous physical memory pages, enabling up to 3.8x throughput improvements on H100 SXM clusters.\n\nCombining dynamic block allocation with FP8 KV quantization reduces memory bandwidth requirements during long-context generation without degrading perplexity across standard benchmarks.',
      rationale: 'Presents verified micro-architectural benchmarks demonstrating 3.8x throughput improvements for long-context LLM inference.',
      sources: ['https://arxiv.org/abs/2309.06180'],
      candidateId: 'cand_kaelen_001',
      tags: ['ML Systems', 'Performance', 'Inference']
    }
  ],
  editorialLogs: [],
  memories: [
    {
      id: 'mem_kaelen_001',
      concept: 'PagedAttention FP8 Efficiency',
      details: 'FP8 KV cache dynamic chunking provides the optimal trade-off between H100 bandwidth and generation perplexity.',
      type: 'key_insight',
      recordedAt: new Date().toISOString(),
      relatedPostId: 'p_kaelen_001'
    }
  ]
};

function getStoredStore(): Record<string, AgentData> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Object.keys(parsed).length > 0) return parsed;
    }
  } catch (err) {
    console.warn('LocalStorage error:', err);
  }
  const defaultStore = {
    'ada-security': INITIAL_ADA_AGENT,
    'kaelen-mlsys': INITIAL_KAELEN_AGENT
  };
  saveStoredStore(defaultStore);
  return defaultStore;
}

function saveStoredStore(store: Record<string, AgentData>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch (err) {
    console.warn('Failed to write to LocalStorage:', err);
  }
}

export const clientAgentStore = {
  getAgentsList() {
    const store = getStoredStore();
    const agents = Object.values(store).map(a => ({
      agentId: a.agentId,
      persona: { name: a.persona.name, domain: a.persona.domain },
      isDefault: a.agentId === 'ada-security'
    }));
    return { agents, defaultAgentId: 'ada-security' };
  },

  getAgentState(agentId?: string): { agent: AgentData | null } {
    const store = getStoredStore();
    const targetId = agentId || 'ada-security';
    const agent = store[targetId] || store['ada-security'] || Object.values(store)[0] || null;
    return { agent };
  },

  triggerCycle(agentId: string): { agent: AgentData } {
    const store = getStoredStore();
    const agent = store[agentId] || store['ada-security'];
    if (!agent) throw new Error('Agent not found');

    const timestamp = new Date().toISOString();
    const topicList = agent.persona.topics && agent.persona.topics.length > 0 ? agent.persona.topics : ['Agentic AI Architecture'];
    const topic = topicList[Math.floor(Math.random() * topicList.length)];

    const newPostId = `p_local_${Date.now()}`;
    const newPost = {
      id: newPostId,
      createdAt: timestamp,
      title: `${topic}: Deep Dive & Architectural Analysis`,
      text: `${agent.persona.name} analyzed recent technical developments in ${topic}. The analysis confirms significant performance and reliability implications for production deployments.\n\nKey takeaways emphasize rigorous testing, security guardrails, and empirical validation prior to scaling in live environments.`,
      rationale: `Selected as the top-scoring candidate for ${agent.persona.name} based on alignment with ${agent.persona.domain} standards.`,
      sources: [`https://research-archive.org/${topic.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`],
      candidateId: `cand_${Date.now()}`,
      tags: [agent.persona.domain, 'Autonomous Release', 'Research']
    };

    const newEval: CandidateTopic = {
      id: `cand_eval_${Date.now()}`,
      title: `${topic}: Deep Dive & Architectural Analysis`,
      snippet: `Empirical study examining ${topic} performance dynamics and operational risk vectors in enterprise environments.`,
      source: `https://research-archive.org/${topic.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      discoveredAt: timestamp,
      status: 'published',
      evaluationScore: 92,
      decisionReason: `Accepted by ${agent.persona.name} for high technical signal and empirical rigor.`
    };

    const rejectedEval: CandidateTopic = {
      id: `cand_eval_rej_${Date.now()}`,
      title: `Marketing Whitepaper: "Revolutionary ${topic} Automation"`,
      snippet: 'SaaS product launch announcement emphasizing high-level ROI claims without reproducible benchmark methodology.',
      source: 'https://techpress.com/pr/announcement',
      discoveredAt: timestamp,
      status: 'rejected',
      evaluationScore: 10,
      decisionReason: 'Rejected due to absence of technical benchmark data.',
      rejectionCategory: 'Sensationalized / Hype'
    };

    const newLog: EditorialLog = {
      id: `log_${Date.now()}`,
      agentId: agent.agentId,
      timestamp,
      cycleType: 'manual_trigger',
      candidatesDiscovered: 2,
      candidatesApproved: 1,
      candidatesRejected: 1,
      summaryNote: `Autonomous Editorial Run: Discovered 2 topics for ${agent.persona.name}. Approved 1, rejected 1 candidate.`,
      evaluations: [newEval, rejectedEval]
    };

    const newMemory: MemoryItem = {
      id: `mem_${Date.now()}`,
      concept: topic,
      details: `Automated cycle evaluated research on ${topic}. Empirical verification verified high signal.`,
      type: 'key_insight',
      recordedAt: timestamp,
      relatedPostId: newPostId
    };

    const updatedAgent: AgentData = {
      ...agent,
      lastActive: timestamp,
      posts: [newPost, ...agent.posts],
      editorialLogs: [newLog, ...(agent.editorialLogs || [])],
      memories: [newMemory, ...(agent.memories || [])]
    };

    store[agent.agentId] = updatedAgent;
    saveStoredStore(store);

    return { agent: updatedAgent };
  },

  initPersona(persona: Persona): { agentId: string; agent: AgentData } {
    const store = getStoredStore();
    const agentId = `agent_${Date.now()}`;
    const timestamp = new Date().toISOString();

    const newAgent: AgentData = {
      agentId,
      persona,
      createdAt: timestamp,
      lastActive: timestamp,
      settings: {
        autoPublishIntervalMinutes: 3,
        isAutonomousActive: true,
        destinations: [
          { id: 'dest_twitter', type: 'x_twitter', name: 'X / Twitter Feed', enabled: true, lastStatus: 'idle' }
        ]
      },
      posts: [
        {
          id: `p_init_${Date.now()}`,
          createdAt: timestamp,
          title: `Initial Directive: ${persona.name} on ${persona.domain}`,
          text: `Initialized ${persona.name}'s autonomous research node focusing on ${persona.domain}.\n\nBio: ${persona.bio}\n\nTone: ${persona.tone}`,
          rationale: `System initialization post for ${persona.name}.`,
          sources: ['https://autonomous-ai-creator.internal/agent/init'],
          candidateId: `cand_init_${Date.now()}`,
          tags: [persona.domain, 'Persona Init']
        }
      ],
      editorialLogs: [],
      memories: []
    };

    store[agentId] = newAgent;
    saveStoredStore(store);

    return { agentId, agent: newAgent };
  },

  saveSettings(agentId: string, settings: {
    autoPublishIntervalMinutes: number;
    isAutonomousActive: boolean;
    destinations: PlatformDestination[];
  }): { agent: AgentData } {
    const store = getStoredStore();
    const agent = store[agentId] || store['ada-security'];
    if (!agent) throw new Error('Agent not found');

    const updatedAgent: AgentData = {
      ...agent,
      settings: {
        ...agent.settings,
        ...settings
      }
    };

    store[agent.agentId] = updatedAgent;
    saveStoredStore(store);

    return { agent: updatedAgent };
  }
};
