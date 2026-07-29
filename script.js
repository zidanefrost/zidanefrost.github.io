const siteConfig = {
  githubUrl: "https://github.com/zidanefrost",
  linkedinUrl: "https://www.linkedin.com/in/zidane-imran-b07574318"
};

const projectData = {
  heartbreak: {
    category: "Software Engineering",
    title: "Heartbreak Insurance",
    summary:
      "A parametric football-cover prototype that converts TxLINE consensus probabilities into fixed-benefit policies, verifies premium transfers on Solana, and pays automatically when the insured team loses.",
    repo: "zidanefrost/heartbreak-insurance",
    repoUrl: "https://github.com/zidanefrost/heartbreak-insurance",
    stack: "Next.js, React, TypeScript, Node.js, TxLINE API, Solana Web3.js, SSE, Docker, Railway",
    proof: [
      "An authenticated official TxLINE adapter for World Cup odds and score snapshots, paired with a clearly labelled deterministic judge replay",
      "Real Solana devnet premium verification and automatic payout transactions with wallet-bound, memo-linked quotes",
      "Production-minded exposure limits, short quote validity, persistent policy state, replay safety, and automatic refund paths"
    ],
    readme: [
      "The live purchase-to-payout experience and technical walkthrough on the deployed Railway application",
      "The TxLINE adapter that normalizes full-match 1X2 probabilities and final score state behind one feed interface",
      "The auditable premium formula, overround normalization, and server-streamed live repricing",
      "The Solana trust boundary covering payer, amount, memo, block time, signature reuse, capacity, and settlement"
    ]
  },
  scopesentry: {
    category: "Infosec",
    title: "ScopeSentry",
    summary:
      "A legal-scope reconnaissance pipeline that collects raw enumeration data and turns it into a cleaner, reviewer-friendly report.",
    repo: "zidanefrost/scopesentry",
    repoUrl: "https://github.com/zidanefrost/scopesentry",
    stack: "Python, fixture-driven scanning, optional live HTTP metadata collection, HTML reporting",
    proof: [
      "Security workflow automation instead of one-off command output",
      "Structured thinking about scope, evidence, and reporting",
      "A strong bridge between pentesting knowledge and software design"
    ],
    readme: [
      "The fixture-driven CLI pipeline and optional live HTTP mode",
      "The generated HTML and JSON report outputs in the output folder",
      "How header gaps and exposed paths are turned into risk signals",
      "The explicit note that the tool is for authorized targets only"
    ]
  },
  pelab: {
    category: "Infosec",
    title: "PE-Lab",
    summary:
      "A Linux privilege-escalation scenario explorer and audit generator that models risky local configurations and explains how to detect and remediate them.",
    repo: "zidanefrost/pe-lab",
    repoUrl: "https://github.com/zidanefrost/pe-lab",
    stack: "Python, JSON scenario modeling, Markdown reporting, static scenario explorer",
    proof: [
      "Hands-on systems understanding beyond surface-level CTF solving",
      "Ability to teach and document security concepts clearly",
      "Awareness of both offensive paths and defensive hardening"
    ],
    readme: [
      "The scenario model covering SUID, cron, PATH hijacking, and capabilities",
      "The Python auditor that turns those scenarios into a concise report",
      "The blue-team signal notes paired with each risk pattern",
      "The static explorer that makes the scenarios easy to browse"
    ]
  },
  cliniclm: {
    category: "Software Engineering",
    title: "ClinicLM Sandbox",
    summary:
      "A public-safe browser demo using synthetic clinical cases, local heuristic reasoning, and evaluation data so you can present advanced work without exposing sensitive material.",
    repo: "zidanefrost/cliniclm-sandbox",
    repoUrl: "https://github.com/zidanefrost/cliniclm-sandbox",
    stack: "HTML, CSS, JavaScript, synthetic datasets, browser-side retrieval, Python evaluation",
    proof: [
      "Thoughtful retrieval and evaluation framing rather than just prompt demos",
      "A privacy-aware approach to publishing complex technical work",
      "The ability to convert research-style work into a usable product"
    ],
    readme: [
      "The synthetic case library and bundled evaluation set",
      "The browser-side reasoning and similarity logic in script.js",
      "The safety framing that keeps the demo public-safe",
      "The Python evaluator that checks the urgency predictions"
    ]
  },
  gradeflow: {
    category: "Software Engineering",
    title: "GradeFlow RBAC",
    summary:
      "A role-based grading workflow demo with local persistence, explicit authorization checks, and a visible audit trail rather than generic CRUD alone.",
    repo: "zidanefrost/gradeflow-rbac",
    repoUrl: "https://github.com/zidanefrost/gradeflow-rbac",
    stack: "HTML, CSS, JavaScript, localStorage state management, authorization logic",
    proof: [
      "Role-based workflow delivery with real access control reasoning",
      "Care around object access, audit logging, and maintainable API design",
      "A strong software engineering counterpart to the infosec repos"
    ],
    readme: [
      "The role rules for student, lecturer, and admin views",
      "The audit log and export flow for every grade change",
      "The local persistence layer that keeps the demo interactive",
      "How the interface changes when permissions change"
    ]
  },
  langchainchatbot: {
    category: "AI",
    title: "langchain_chatbot",
    summary:
      "A retrieval-based QA chatbot built during a deeper dive into RAG pipelines, using LangChain, OpenAI, and ChromaDB with a FAISS-backed vector store.",
    repo: "zidanefrost/langchain_chatbot",
    repoUrl: "https://github.com/zidanefrost/langchain_chatbot",
    stack: "Python, LangChain, OpenAI API, ChromaDB, FAISS, terminal CLI",
    proof: [
      "Hands-on understanding of retrieval pipelines instead of just calling an LLM endpoint",
      "Comfort with chunking, embeddings, vector search, and answer generation flow",
      "Ability to turn AI experimentation into a small usable tool"
    ],
    readme: [
      "How the domain-specific document is split and embedded",
      "How ChromaDB and the FAISS backend are used for retrieval",
      "How the terminal QA flow is wired through LangChain",
      "The setup requirements for running it locally with an API key"
    ]
  },
  socialsentiment: {
    category: "AI",
    title: "social_sentiment_nlp_project",
    summary:
      "A lightweight social sentiment analysis pipeline that combines SpaCy tokenization with DistilBERT-based classification and CSV export for quick result inspection.",
    repo: "zidanefrost/social_sentiment_nlp_project",
    repoUrl: "https://github.com/zidanefrost/social_sentiment_nlp_project",
    stack: "Python, pandas, transformers, DistilBERT, SpaCy, torch",
    proof: [
      "Practical NLP workflow experience beyond toy notebooks",
      "Comfort combining preprocessing, model inference, and exportable outputs",
      "A bias toward building compact experiments that still produce usable artifacts"
    ],
    readme: [
      "How tweets are loaded and optionally sampled from CSV",
      "How SpaCy tokenization is paired with Hugging Face inference",
      "How the output is exported to tweets_with_sentiment.csv",
      "What the weekend-project scope was meant to explore"
    ]
  },
  basicaudit: {
    category: "Infosec",
    title: "basic-security-audit-script",
    summary:
      "A lightweight Linux audit script that checks common baseline security controls such as SSH root login, sudo access, open ports, world-writable files, and firewall status.",
    repo: "zidanefrost/basic-security-audit-script",
    repoUrl: "https://github.com/zidanefrost/basic-security-audit-script",
    stack: "Bash, Linux, permission auditing, firewall checks, local system review",
    proof: [
      "A practical approach to baseline host-hardening checks",
      "Comfort turning Linux security concepts into a quick operational script",
      "A focus on useful outputs for beginners, students, or small environments"
    ],
    readme: [
      "The checks for SSH root login, sudo users, and open ports",
      "How world-writable files and UFW status are surfaced",
      "The simple shell usage and redirection into a results file",
      "The project scope as a lightweight local security audit"
    ]
  },
  guidecare: {
    category: "AI",
    title: "NHS Clinical Decision-Support Pipeline",
    summary:
      "An end-to-end ML clinical decision tool built as team leader for UCL IXN, fine-tuning an open-source LLM locally with QLoRA and serving it through a Flask API to assist healthcare professionals.",
    repo: "R1ch1k/guide-care",
    repoUrl: "https://github.com/R1ch1k/guide-care",
    stack: "Python, Hugging Face, QLoRA, Flask, clinical NLP, LLM fine-tuning",
    proof: [
      "End-to-end ownership of an ML pipeline from fine-tuning to API deployment",
      "Applied QLoRA to fine-tune a local LLM under real hardware constraints",
      "Led a team to deliver a working clinical support tool for UCL IXN"
    ],
    readme: [
      "The QLoRA fine-tuning pipeline and model configuration",
      "The Flask API that serves clinical decision support responses",
      "The clinical NLP preprocessing and evaluation workflows",
      "How the system runs locally without exposing patient data"
    ]
  },
  duobingo: {
    category: "AI",
    title: "Duobingo",
    summary:
      "A generative UI language-learning app built for the Google GenUI Hackathon, using AI-driven interface generation to power interactive bingo-style vocabulary games.",
    repo: "IndigoLuksch/Duobingo-GenUI-Hack",
    repoUrl: "https://github.com/IndigoLuksch/Duobingo-GenUI-Hack",
    stack: "Generative UI, Google AI APIs, JavaScript, interactive game design",
    proof: [
      "Shipped a working product under hackathon time pressure",
      "Applied generative UI techniques to produce adaptive, AI-generated game interfaces",
      "Cross-team collaboration for the Google GenUI Hackathon"
    ],
    readme: [
      "The generative UI approach and how the interface is produced dynamically",
      "How Google AI APIs drive vocabulary content and game generation",
      "The bingo-style game mechanics and user interaction model",
      "The hackathon submission structure and demo"
    ]
  },
  gradesmgmt: {
    category: "Software Engineering",
    title: "Student Grade Management System",
    summary:
      "A UCL coursework project co-developing a full-stack grade management application focused on role-safe API design, CORS configuration, and explicit ID handling to prevent unintended object access.",
    repo: "UCL coursework — not publicly available",
    repoUrl: null,
    stack: "Spring Boot, React, Java, REST API, CORS configuration, role-based access control",
    proof: [
      "Role-safe REST endpoint design with explicit authorization at the API level",
      "Thoughtful CORS configuration and ID handling to prevent object access vulnerabilities",
      "Full-stack delivery combining a Java Spring Boot backend with a React frontend"
    ],
    readme: [
      "The Spring Boot REST API and role-based authorization model",
      "How CORS is configured to restrict cross-origin access appropriately",
      "The explicit ID handling approach that reduces unintended object access risk",
      "The React frontend and how it integrates with the secured backend"
    ]
  }
};

const revealElements = document.querySelectorAll(".reveal");
const filterButtons = document.querySelectorAll("[data-filter]");
const projectCards = document.querySelectorAll(".project-card");
const projectDialog = document.getElementById("project-dialog");

function applyConfig() {
  document.querySelectorAll("[data-config-link='githubUrl']").forEach((element) => {
    element.href = siteConfig.githubUrl;
  });

  document.querySelectorAll("[data-config-link='linkedinUrl']").forEach((element) => {
    element.href = siteConfig.linkedinUrl;
  });
}

function setFilter(filterValue) {
  filterButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.filter === filterValue);
  });

  projectCards.forEach((card) => {
    const matches = filterValue === "all" || card.dataset.category === filterValue;
    card.classList.toggle("is-hidden", !matches);
  });
}

function fillList(listElement, items) {
  listElement.replaceChildren();
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    listElement.appendChild(li);
  });
}

function openProjectDialog(projectId) {
  const project = projectData[projectId];
  if (!project || !projectDialog) {
    return;
  }

  document.getElementById("dialog-category").textContent = project.category;
  document.getElementById("dialog-title").textContent = project.title;
  document.getElementById("dialog-summary").textContent = project.summary;
  const repoEl = document.getElementById("dialog-repo");
  repoEl.textContent = project.repo;
  if (project.repoUrl) {
    repoEl.href = project.repoUrl;
    repoEl.style.pointerEvents = "";
    repoEl.style.opacity = "";
  } else {
    repoEl.removeAttribute("href");
    repoEl.style.pointerEvents = "none";
    repoEl.style.opacity = "0.5";
  }
  document.getElementById("dialog-stack").textContent = project.stack;

  fillList(document.getElementById("dialog-proof-list"), project.proof);
  fillList(document.getElementById("dialog-readme-list"), project.readme);

  projectDialog.showModal();
}

function setupFilters() {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setFilter(button.dataset.filter);
    });
  });
}

function setupProjectButtons() {
  document.querySelectorAll("[data-open-project]").forEach((button) => {
    button.addEventListener("click", () => {
      openProjectDialog(button.dataset.openProject);
    });
  });
}

function setupRevealObserver() {
  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((element) => observer.observe(element));
}

applyConfig();
setFilter("all");
setupFilters();
setupProjectButtons();
setupRevealObserver();
