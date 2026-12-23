/*
  All content for simplymanas.in lives in this file.
  Edit here; app.js only renders it.

  Posts: every title, URL and date below was checked against the original page
  (dev.to API, archived DZone pages, the Medium feed, YouTube feed) on 23 Dec 2026.
  `gist` and `takeaways` are summaries written with AI help. Where the full
  article could not be read (Medium blocks automated readers), `gist` is null
  and `why` is the article's own subtitle.
*/

window.SITE = {
  name: "Manas Dash",
  handle: "@simplymanas",
  domain: "simplymanas.in",
  tagline:
    "Software architect, 21 years in the craft. I write about AI in real systems, MCP, system design and the habits that make good engineers.",
  email: "simplymanas@gmail.com",
  newsCollected: "2026-12-23"
};

window.SECTIONS = [
  {
    id: "ai",
    name: "AI in systems",
    color: "red",
    blurb: "Putting models into production systems, and who answers for them."
  },
  {
    id: "mcp",
    name: "MCP in practice",
    color: "yellow",
    blurb: "Measuring, testing and running Model Context Protocol servers."
  },
  {
    id: "design",
    name: "System design",
    color: "green",
    blurb: "How large systems work, and how to store their data."
  },
  {
    id: "craft",
    name: "Craft and career",
    color: "black",
    blurb: "Principles, habits and interviews from two decades of building software."
  }
];

window.ROLES = [
  { id: "engineer", name: "Engineers" },
  { id: "senior", name: "Senior engineers" },
  { id: "architect", name: "Architects" },
  { id: "lead", name: "Leads and managers" }
];

window.POSTS = [
  /* ---------- AI in systems ---------- */
  {
    id: "harness-engineering",
    section: "ai",
    source: "DZone",
    date: "2026-07-08",
    short: "Harness",
    title: "Harness Engineering for AI: Why the Model Is Only Half the System",
    url: "https://dzone.com/articles/harness-engineering-ai",
    roles: ["engineer", "senior", "architect"],
    why: "Most AI failures in production are failures of everything around the model, not of the model.",
    gist:
      "A raw LLM is an engine with no brakes, steering or dashboard; harness engineering builds the chassis around it. The article names six layers, from context and memory to observability, and builds each one into a working trip-planning agent.",
    takeaways: [
      "A hallucinated hotel or a price in the wrong currency is a harness gap, not a model gap.",
      "Each layer answers one question. Guardrails: what is the model not allowed to do? Verification: can we trust what came back?",
      "Wrap the whole pipeline in observability, so a bad answer can be explained after the fact."
    ],
    ask: "Which of the six layers is missing from our AI feature today?"
  },
  {
    id: "ai-rules-29-repos",
    section: "ai",
    source: "Medium",
    date: "2026-12-23",
    short: "AI PR rules",
    title: "I read the AI rules of 29 top GitHub repos. Here’s who will accept your AI-assisted pull request.",
    url: "https://medium.com/simplymanas/i-read-the-ai-rules-of-29-top-github-repos-heres-who-will-accept-your-ai-assisted-pull-request-fafd53c51cee",
    roles: ["engineer", "senior", "lead"],
    why: "Most will. But nearly half want something from you first, and a few won’t take your PR at all.",
    gist: null,
    takeaways: [],
    ask: "What does our own repo say about AI-assisted contributions?"
  },
  {
    id: "spec-is-a-wish",
    section: "ai",
    source: "Medium",
    date: "2026-12-23",
    short: "Spec",
    title: "A Spec Your Tests Can’t Check Is Just a Wish",
    url: "https://medium.com/simplymanas/a-spec-your-tests-cant-check-is-just-a-wish-f827a5e02011",
    roles: ["engineer", "senior", "architect"],
    why: "I turned one line of my README into tests. Then I watched the package nearly triple in size, and the tests let it.",
    gist: null,
    takeaways: [],
    ask: "Which promise in our README has no test behind it?"
  },
  {
    id: "twelve-week-ai",
    section: "ai",
    source: "Medium",
    date: "2026-12-23",
    short: "12 weeks",
    title: "The 12-Week AI Engineering Challenge: Build, Don’t Bookmark",
    url: "https://medium.com/simplymanas/the-12-week-ai-engineering-challenge-build-dont-bookmark-9c1e572a9795",
    roles: ["engineer", "senior"],
    why: "Part 1 of a four-part series. The rule is in the title: build, don’t bookmark.",
    gist: null,
    takeaways: [],
    ask: "What would each of us build in twelve weeks if we stopped saving links?"
  },
  {
    id: "who-is-responsible",
    section: "ai",
    source: "DZone",
    date: "2025-03-10",
    short: "Blame",
    title: "Is AI Responsible for Its Actions, or Should Humans Take the Blame?",
    url: "https://dzone.com/articles/are-you-responsible-or-is-ai",
    roles: ["engineer", "architect", "lead"],
    why: "AI is a tool. When it fails, the failure traces back to how people built, trained or used it.",
    gist:
      "Blaming AI for a mistake is like blaming a calculator for a wrong input. The article sets out the principles of responsible AI and puts the duty on the people who build and run it.",
    takeaways: [
      "Responsible AI means building, using and controlling AI safely and fairly.",
      "Seven principles: fairness, transparency, accountability, privacy and security, robustness and safety, human control, beneficence.",
      "If AI makes a mistake, we should be able to understand why. Explainability builds trust."
    ],
    ask: "When our AI feature gets something wrong, who on the team owns the fix?"
  },
  {
    id: "llm-for-pms",
    section: "ai",
    source: "DZone",
    date: "2023-12-30",
    short: "LLM for PMs",
    title: "LLM Strategies for Product Managers",
    url: "https://dzone.com/articles/crafting-success-llm-strategies-for-product-manage",
    roles: ["lead"],
    why: "Where a product manager can use an LLM at each stage, from idea to market.",
    gist:
      "The article walks the product lifecycle from idea to launch and shows where an LLM can help at each stage. The skill underneath is prompt engineering: writing a query, command or brief the model can act on.",
    takeaways: [
      "LLMs can help product managers draft narratives, content and insights across the lifecycle.",
      "A prompt can be a question, a command, feedback, or a detailed brief with context.",
      "Includes a story ChatGPT wrote from a well-crafted prompt."
    ],
    ask: "Where in our product cycle would a good prompt save someone a day?"
  },
  {
    id: "chatgpt-real-life",
    section: "ai",
    source: "DZone",
    date: "2023-01-04",
    short: "ChatGPT",
    title: "The ChatGPT Model: A Real-Life Example",
    url: "https://dzone.com/articles/the-chat-gpt-model",
    roles: ["engineer"],
    why: "An early look at ChatGPT, written by asking it questions and refining the answers.",
    gist:
      "The piece explains what the ChatGPT model is, how its transformer predicts text one word at a time, and where chatbots could use it. It was written by prompting ChatGPT over and over, which makes the article its own example.",
    takeaways: [
      "Written together with ChatGPT, as a working demonstration.",
      "Covers how it works, likely uses, and its limits and challenges.",
      "Good answers depend on imaginative, detailed questions."
    ],
    ask: "What did we expect from chatbots in early 2023 that turned out right, or wrong?"
  },

  /* ---------- MCP in practice ---------- */
  {
    id: "stateless-mcp",
    section: "mcp",
    source: "Medium",
    date: "2026-12-06",
    short: "Stateless",
    title: "Stateless MCP: How the 2026‑07‑28 Spec Changes the Way Agents Call Tools",
    url: "https://medium.com/simplymanas/stateless-mcp-how-the-2026-07-28-spec-changes-the-way-agents-call-tools-01e7d69a9fef",
    roles: ["engineer", "senior", "architect"],
    why: "No handshake, no session, any instance can answer. A hands-on tour with a runnable TypeScript server.",
    gist:
      "Under the 2026-07-28 MCP spec, any server instance can answer any request. The companion demo runs one tool call across two instances behind a plain round-robin load balancer, with no sessions and no shared storage.",
    takeaways: [
      "Instance A asks the user a question and instance B finishes the job.",
      "The runnable demo is on GitHub as stateless-mcp-demo: Node.js 22+, then npm start.",
      "Also covers where UTCP fits next to MCP."
    ],
    ask: "Which of our MCP servers keep session state, and what would it take to drop it?"
  },
  {
    id: "mcp-78-servers",
    section: "mcp",
    source: "dev.to",
    date: "2026-12-02",
    short: "78 servers",
    title: "What 78 popular MCP servers send to the model on every request",
    url: "https://dev.to/simplymanas/what-78-popular-mcp-servers-send-to-the-model-on-every-request-1mba",
    roles: ["engineer", "senior", "architect"],
    why: "A monthly scorecard of how many tokens popular MCP servers add to every request.",
    gist:
      "Every connected MCP server sends its whole tool list to the model with each request, and you pay for it every turn. Of 78 servers measured on 1 December, the median adds 3,522 tokens; twenty add over 10,000.",
    takeaways: [
      "2,267 tools in all. 72% carry safety annotations; 19 servers label none.",
      "2,082 of 11,571 parameters have no description, so the model has only the name.",
      "Counted with OpenAI’s o200k tokenizer; the old characters-÷-4 estimate ran about 13% high."
    ],
    ask: "How many tokens do our MCP servers spend before anyone types?"
  },
  {
    id: "mcp-survey",
    section: "mcp",
    source: "MCP Master Tester",
    date: "2026-11-21",
    short: "Survey",
    title: "How much context do popular MCP servers use?",
    url: "https://simplymanas.github.io/mcp-master-tester/survey.html",
    roles: ["engineer", "architect"],
    why: "The first survey: 28 servers, 335 tools, and four that each send over 10,000 tokens.",
    gist:
      "A snapshot of what 28 popular MCP servers send to the model before you ask anything. Most are small, but connecting the four largest sends about 77,000 tokens with every request.",
    takeaways: [
      "Largest was Firecrawl MCP at about 24,568 tokens, then Azure MCP and Notion MCP.",
      "Seven servers had no safety labels on their tools.",
      "It became a monthly scorecard that also covers the 100 most downloaded registry servers."
    ],
    ask: "Should every MCP server we connect have a token budget?"
  },
  {
    id: "testing-mcp",
    section: "mcp",
    source: "Medium",
    date: "2026-11-03",
    short: "Testing",
    title: "Testing Any MCP Server, Step by Step, with MCP Master Tester",
    url: "https://medium.com/simplymanas/testing-any-mcp-server-step-by-step-with-mcp-master-tester-5b5cf4c0cc35",
    roles: ["engineer", "senior"],
    why: "A full testing session that takes the model out of the loop, so you see the bug directly.",
    gist:
      "Instead of wiring a server into an AI client and squinting at what the model does, the tester connects straight to the server. You call each tool by hand and watch every JSON-RPC message go by.",
    takeaways: [
      "One command, no install: npx mcp-master-tester, then open 127.0.0.1:6280.",
      "Seven steps: launch, connect, run a tool, read resources and prompts, watch the log, lint, test your own server.",
      "Needs Node.js 20 or newer; the defaults launch the official reference server."
    ],
    ask: "Do we test our MCP server directly, or only through a model?"
  },
  {
    id: "mcp-tester-video",
    section: "mcp",
    source: "YouTube",
    date: "2026-10-18",
    short: "Video",
    title: "MCP Master Tester: Test Any MCP Server in One Command (Free & Open Source)",
    url: "https://www.youtube.com/watch?v=wU5H3hoSfCc",
    roles: ["engineer"],
    why: "Built an MCP server? A short video on how to know it actually works.",
    gist:
      "A walkthrough of MCP Master Tester, a free, open-source local web UI that connects to any MCP server over stdio, Streamable HTTP or SSE. It builds a form for every tool, resource and prompt from its schema.",
    takeaways: [
      "The backend proxies traffic, so you never hit CORS errors.",
      "Secrets in env vars and headers are masked automatically.",
      "It asks before running destructive tools and times every call."
    ],
    ask: "What would we catch if we ran this against our server today?"
  },

  /* ---------- System design ---------- */
  {
    id: "how-upi-works",
    section: "design",
    source: "Medium",
    date: "2026-11-03",
    short: "UPI",
    title: "How UPI Works: A Complete System Design Guide",
    url: "https://medium.com/simplymanas/how-upi-works-a-complete-system-design-guide-9b00e4dcbd1e",
    roles: ["senior", "architect"],
    why: "A study guide to the design of India’s UPI payments system, for senior to staff engineers.",
    gist: null,
    takeaways: [],
    ask: "What would change in our design if we had to move money at UPI’s scale?"
  },
  {
    id: "how-llms-work",
    section: "design",
    source: "Medium",
    date: "2026-11-04",
    short: "LLM design",
    title: "How Large Language Models Work: A Complete Design Guide",
    url: "https://medium.com/simplymanas/how-large-language-models-work-a-complete-design-guide-9635358f4f17",
    roles: ["senior", "architect"],
    why: "A study guide to how LLMs work, for senior to staff engineers and ML practitioners.",
    gist: null,
    takeaways: [],
    ask: "How much of the model do we need to understand to design around it?"
  },
  {
    id: "good-database-design",
    section: "design",
    source: "DZone",
    date: "2023-09-22",
    short: "DB design",
    title: "What Is Good Database Design?: Modern Data Architecture Considerations, Challenges, and Recommendations",
    url: "https://dzone.com/articles/what-is-good-database-design",
    roles: ["engineer", "senior", "architect"],
    why: "Written for DZone’s 2023 Database Systems Trend Report: what good design means in a layered architecture.",
    gist:
      "Good database design keeps data accurate, consistent and intact while staying fast and easy to use at volume. The article places storage, data access and presentation layers, then covers considerations, challenges and advice.",
    takeaways: [
      "The foundation is a storage layer of one or more SQL, NoSQL or NewSQL databases.",
      "A data access layer, using an ORM or DAOs, sits between storage and services.",
      "The goal is to handle high traffic and data volume with little downtime."
    ],
    ask: "Is our data access layer helping us, or hiding problems?"
  },
  {
    id: "nosql-vs-sql",
    section: "design",
    source: "DZone",
    date: "2023-03-25",
    short: "SQL / NoSQL",
    title: "NoSQL vs SQL: What, Where, and How",
    url: "https://dzone.com/articles/nosql-vs-sql-learning-by-differentiating",
    roles: ["engineer"],
    why: "A beginner’s guide to choosing between SQL and NoSQL, with use cases and failure modes.",
    gist:
      "Compares relational and NoSQL databases: where each came from, which real applications use them, and when each performs better. NoSQL is an alternative for some use cases, not a replacement.",
    takeaways: [
      "SQL brings consistency and transactions; NoSQL usually scales out across servers.",
      "The CAP theorem frames the trade-off for any distributed data store.",
      "Also covers cloud databases, decision tools and common causes of failure."
    ],
    ask: "Which of our data stores was picked by habit rather than by need?"
  },
  {
    id: "caching-mind-map",
    section: "design",
    source: "dev.to",
    date: "2020-05-15",
    short: "Caching",
    title: "Caching mind map, from my notes",
    url: "https://dev.to/simplymanas/caching-mind-map-from-my-notes-4f6f",
    roles: ["engineer", "senior"],
    why: "Caching on one page, as a mind map from my notes.",
    gist: "A single downloadable mind map of caching, drawn from my own notes. Download it and zoom in on a branch to read it.",
    takeaways: [],
    ask: "Where do we cache today, and who decides when it goes stale?"
  },

  /* ---------- Craft and career ---------- */
  {
    id: "twelve-principles",
    section: "craft",
    source: "DZone",
    date: "2025-07-08",
    short: "12 principles",
    title: "12 Principles for Better Software Engineering",
    url: "https://dzone.com/articles/12-principles-great-developer-software-engineering-tips",
    roles: ["engineer", "senior", "lead"],
    why: "Twelve principles that shaped how I think about engineering, each with an example and a tip.",
    gist:
      "Twelve quotes turned into working principles, from “the most elegant solution is the one you never have to maintain” to “yesterday’s expertise is today’s starting line”. Great developers are thoughtful and communicative, not only good at code.",
    takeaways: [
      "Before building, ask whether a library, a service or a simpler process already solves it.",
      "Master your tools but don’t worship them. Fundamentals outlast frameworks.",
      "Write programs for people to read."
    ],
    ask: "Which feature on our roadmap could we avoid building at all?"
  },
  {
    id: "code-wisdom-2024",
    section: "craft",
    source: "DZone",
    date: "2024-02-01",
    short: "Code wisdom",
    title: "Code Wisdom 2024: A Yearlong Adventure of Developer Enlightenment",
    url: "https://dzone.com/articles/code-wisdom-a-yearlong-adventure-of-developer-enlightenment",
    roles: ["engineer", "senior"],
    why: "One theme a month for a year of growing as a developer.",
    gist:
      "Twelve monthly themes, each with a quote, advice and what you gain from it: achievable goals in January, team collaboration in February, embracing new technology in March, and on through the year.",
    takeaways: [
      "Split a big goal into small, achievable stories and celebrate the wins.",
      "Debug team dynamics like code: listen, communicate, resolve conflict early.",
      "Keep your stack moving. Change is the only constant."
    ],
    ask: "What one theme would our team pick for this month?"
  },
  {
    id: "future-of-jobs-short",
    section: "craft",
    source: "YouTube",
    date: "2026-12-13",
    short: "Jobs 2032",
    title: "217M jobs are boarding, 128M cancelled: where jobs go by 2032",
    url: "https://www.youtube.com/watch?v=PMjZxF5PW2M",
    roles: ["engineer", "senior", "lead"],
    why: "Where jobs are moving, and the skills that get you on board, from the WEF Future of Jobs Report 2027.",
    gist:
      "A one-minute short on the WEF Future of Jobs Report 2027. Security, automation and AI/ML specialists grow fastest, while some clerical roles, and even some web developer roles, shrink.",
    takeaways: [
      "Fastest growth: security, automation and AI/ML specialists (+38% to +44%).",
      "Shrinking: cashiers −11M, admin and clerical roles, web developers −22%.",
      "The boarding pass: AI literacy plus human skills like resilience and analytical thinking."
    ],
    ask: "Which of those skills are we deliberately growing on this team?"
  },
  {
    id: "tech-interviews",
    section: "craft",
    source: "dev.to",
    date: "2018-12-31",
    short: "Interviews",
    title: "Tech Interviews: This might be your next question",
    url: "https://dev.to/simplymanas/tech-interviews-this-might-be-your-next-question-575c",
    roles: ["engineer", "senior"],
    why: "A curated list of articles, videos and books for interview preparation.",
    gist:
      "A reading list for tech interviews, grouped by topic: system design, architecture, scaling, microservices and more. It lives on as the TechInterviews site on GitHub Pages.",
    takeaways: [
      "System design picks include LinkedIn’s essay on the log and the System Design Primer.",
      "Case studies cover WhatsApp’s architecture and how it scaled.",
      "Kept up to date at simplymanas.github.io/TechInterviews."
    ],
    ask: "What would we add to this list from our own interview loops?"
  },
  {
    id: "spring-mind-map",
    section: "craft",
    source: "dev.to",
    date: "2019-06-11",
    short: "Spring",
    title: "A Mind map on Spring Framework",
    url: "https://dev.to/simplymanas/a-mind-map-on-spring-framework-34e7",
    roles: ["engineer"],
    why: "Spring notes as a mind map, because notes you enjoy rereading actually get reread.",
    gist: "A one-page mind map of the Spring Framework, from a note-taking experiment: notes drawn as mind maps are easier to come back to.",
    takeaways: [],
    ask: "How do we keep notes that we actually read again?"
  },
  {
    id: "productivity-boosters",
    section: "craft",
    source: "dev.to",
    date: "2018-05-05",
    short: "Tools",
    title: "Productivity Boosters: tools of my choice",
    url: "https://dev.to/simplymanas/productivity--boosters-tools-of-my-choice-4ib5",
    roles: ["engineer"],
    why: "The apps and techniques I used every day in 2018, from Pomodoro to mind maps.",
    gist:
      "A personal list of daily helpers: the Pomodoro technique, Codota for code search, Grammarly, FreeMind for notes, Google Keep, a simple to-do list and the Enki learning app.",
    takeaways: [
      "Pomodoro makes you aware of the quality of the time you spend.",
      "At the time, about 80% of my notes lived in FreeMind.",
      "A few minutes of learning every morning adds up."
    ],
    ask: "Which tool really saves you time each day, and which only feels productive?"
  }
];

/* News: collected 23 Dec 2026 from the InfoQ, The New Stack, Cloudflare and
   GitHub blog feeds. Gists are short paraphrases of each source's own summary. */
window.NEWS = [
  {
    breaking: true,
    topic: "Security",
    date: "2026-12-23",
    source: "InfoQ",
    headline: "HashiCorp Suspends HCP Terraform After CI Credential Theft",
    url: "https://www.infoq.com/news/2026/12/hashicorp-ci-credential-theft/",
    gist: "Compromised automation accounts ran credential-stealing code, exposing release-signing keys and cloud secrets. HashiCorp restricted releases, rotated credentials and suspended its hosted Terraform service."
  },
  {
    breaking: true,
    topic: "AI",
    date: "2026-12-23",
    source: "InfoQ",
    headline: "Anthropic Shifts Claude Code Best Practices From Prompt Tuning to Automated Harness Controls",
    url: "https://www.infoq.com/news/2026/12/claude-code-playbook/",
    gist: "The guidance moves from careful prompting to configuration, permission classification and verification. A classifier blocks risky commands, but deterministic deny rules, hooks and CI checks are still advised."
  },
  {
    breaking: true,
    topic: "Programming",
    date: "2026-12-23",
    source: "InfoQ",
    headline: "Node.js 27 Alpha: First Release Under New Annual Cadence with V8 15.6 and New ECMAScript Features",
    url: "https://www.infoq.com/news/2026/12/node-27-alpha/",
    gist: "The first alpha under a yearly cadence brings V8 15.6, new iterator features and OpenSSL 4.1.0. Not for production; Node.js 27 LTS is planned for October 2027."
  },
  {
    breaking: true,
    topic: "Security",
    date: "2026-12-21",
    source: "The New Stack",
    headline: "Malicious Qwen4 model on Hugging Face targets coding agents",
    url: "https://thenewstack.io/qwen4-hugging-face-malware/",
    gist: "JFrog researchers found hidden prompt injection attacks in a repackaged Qwen4 model on Hugging Face."
  },
  {
    breaking: false,
    topic: "AI",
    date: "2026-12-22",
    source: "InfoQ",
    headline: "Anthropic Scales Code Review with Outcome-Driven Policies, Cutting Reverts by Two-Thirds",
    url: "https://www.infoq.com/news/2026/12/ai-code-review/",
    gist: "A policy engine routes each change to zero, one or two human reviewers and audits production outcomes daily. Reverts fell from 4.9 to 1.6 per 1,000 merges."
  },
  {
    breaking: false,
    topic: "AI",
    date: "2026-12-23",
    source: "InfoQ",
    headline: "Your Evals Are Lying to You: Debugging LLM-as-Judge and RAG Evaluations Before Wrong Answers Ship",
    url: "https://www.infoq.com/articles/your-evals-are-lying-to-you-debugging-llm-as-judge-and-rag/",
    gist: "When code is cheap to write, the hard part is knowing it is right. The failures an LLM judge can hide, and the experiments that expose them."
  },
  {
    breaking: false,
    topic: "AI",
    date: "2026-12-21",
    source: "The New Stack",
    headline: "Every major cloud now has an MCP server, and each one logs agent actions differently",
    url: "https://thenewstack.io/mcp-server-security-checks/",
    gist: "A six-month review of a read-only MCP server shows why security teams look hard at an agent’s identity, reach, approvals and audit trail."
  },
  {
    breaking: false,
    topic: "Architecture",
    date: "2026-12-22",
    source: "InfoQ",
    headline: "Inside Honeycomb's Move From Lambda Functions to Managed Instances",
    url: "https://www.infoq.com/news/2026/12/honeycomb-lambda-functions/",
    gist: "Honeycomb moved most of its query compute to Lambda Managed Instances, which run on EC2 capacity it chooses, cutting costs by up to 56%."
  },
  {
    breaking: false,
    topic: "Architecture",
    date: "2026-12-21",
    source: "InfoQ",
    headline: "Pinterest Rebuilds Guardian Abuse Platform, Reducing Indexed Data Scale from 20K to 1K Columns",
    url: "https://www.infoq.com/news/2026/12/pinterest-guardian-v2-abuse/",
    gist: "A monolith became separate paths for analytics, streaming and replay, built on StarRocks, Flink and Iceberg, with sub-second feature-discovery queries."
  },
  {
    breaking: false,
    topic: "Reliability",
    date: "2026-12-21",
    source: "Cloudflare",
    headline: "Introducing global rate limiting",
    url: "https://blog.cloudflare.com/global-rate-limiting/",
    gist: "A tiered, push-based replication system keeps rate-limit counters in sync across the edge, to protect origins from highly distributed attacks."
  },
  {
    breaking: false,
    topic: "Reliability",
    date: "2026-12-21",
    source: "The New Stack",
    headline: "Your traces look fine. Your context propagation is broken.",
    url: "https://thenewstack.io/context-propagation-silent-failures/",
    gist: "Every request that crosses a service boundary must carry its trace context. When it silently doesn’t, traces still look healthy."
  },
  {
    breaking: false,
    topic: "Reliability",
    date: "2026-12-18",
    source: "Cloudflare",
    headline: "Observing BGP during an RPKI outage",
    url: "https://blog.cloudflare.com/bgp-during-rpki-outage/",
    gist: "A renewed RPKI trust anchor certificate published on 18 November caused an outage for some networks. How it affected BGP, and mitigations for next time."
  },
  {
    breaking: false,
    topic: "Programming",
    date: "2026-12-21",
    source: "InfoQ",
    headline: "Java News Roundup: Oracle CSPUs, jitNN, JNoSQL, Grails, LangChain4j CDI, Eclipse Conatia",
    url: "https://www.infoq.com/news/2026/12/java-news-roundup-dec14-2026/",
    gist: "The week of 14 December in Java: Oracle’s December patch updates, new projects jitNN and Eclipse Conatia, and point releases across the ecosystem."
  },
  {
    breaking: false,
    topic: "Programming",
    date: "2026-12-21",
    source: "GitHub Blog",
    headline: "Highlights from Git 2.98",
    url: "https://github.blog/open-source/git/highlights-from-git-2-98/",
    gist: "Faster pushes into large repositories and better performance for repositories that share objects, as Git prepares for 3.0."
  }
];

/* About me. Facts come from the GitHub profile README and about.me. */
window.ABOUT = {
  intro: [
    "I’m Manas Dash, a software architect with 21 years of hands-on production experience, currently at Tesco Technology in Bangalore.",
    "My foundation is core computer science: distributed systems, event-driven architecture, API design and system thinking. I’ve spent two decades building systems that are resilient, observable and maintainable at retail scale, serving millions of customers.",
    "AI is a capability I apply through that craft, not instead of it. I’m not training models. I integrate LLMs into production pipelines, design agentic workflows, and make conversational AI a reliable part of distributed systems, the same way Kafka or Redis earn their place."
  ],
  quote: "Good architecture is not about chasing what’s new. It’s about knowing what’s foundational.",
  facts: [
    { label: "Experience", value: "21 years" },
    { label: "Work", value: "Tesco Technology" },
    { label: "Based in", value: "Bangalore, India" },
    { label: "Education", value: "MCA" }
  ],
  now: [
    "Retail-scale distributed systems and AI-implemented solutions at Tesco Technology.",
    "MCP Master Tester, an open-source testing tool for MCP servers, in my own time.",
    "Writing about AI integration patterns, agentic workflows and LLMs in production.",
    "Ikigai: happiness is the destination. Sharing is the vehicle."
  ],
  stack: [
    { group: "Core", items: ["Java", "Python", "Spring", "Linux", "Git"] },
    { group: "Distributed systems", items: ["Kafka", "Redis", "Kubernetes", "Docker", "AWS"] },
    { group: "AI in systems", items: ["LLM integration", "Conversational AI", "Agentic AI", "MCP"] },
    { group: "Practices", items: ["Microservices", "CI/CD", "Agile", "ADRs"] }
  ],
  projects: [
    {
      name: "MCP Master Tester",
      url: "https://github.com/simplymanas/mcp-master-tester",
      site: "https://simplymanas.github.io/mcp-master-tester/",
      text: "Test any MCP server: a local web UI to run its tools, plus lint, a smoke test and evals for CI. One npx command."
    },
    {
      name: "stateless-mcp-demo",
      url: "https://github.com/simplymanas/stateless-mcp-demo",
      text: "One MCP tool call across two server instances behind a round-robin load balancer, under the 2026-07-28 spec."
    },
    {
      name: "mind-maps",
      url: "https://github.com/simplymanas/mind-maps",
      text: "Notes as mind maps, from articles, trainings and books: SOLID, software design and more."
    },
    {
      name: "TechInterviews",
      url: "https://github.com/simplymanas/TechInterviews",
      site: "https://simplymanas.github.io/TechInterviews/",
      text: "Frequently asked questions and reading lists for tech interviews."
    },
    {
      name: "back-to-basics",
      url: "https://github.com/simplymanas/back-to-basics",
      text: "A visual series on fundamentals for engineers at every level. No fluff."
    }
  ],
  guidance: [
    "Moving from senior engineer to architect",
    "Choosing depth or breadth: distributed systems, AI integration, cloud, backend",
    "Thinking in systems: trade-offs, CAP, event-driven or request-driven",
    "Building a visible engineering profile: GitHub, writing, talks",
    "Preparing for principal and architect interviews"
  ],
  consulting: [
    "System and API architecture",
    "AI-implemented systems: LLMs and agents as reliable components",
    "Distributed systems: Kafka, Redis, Couchbase, eventual consistency",
    "Cloud-native engineering: AWS, Docker, Kubernetes, CI/CD",
    "Engineering culture: code review, ADRs, engineering principles"
  ]
};

/*
  Profiles. `stat` is optional: a short line such as "Level 7 · 6,200 points".
  Google Maps shows Local Guide level and points only to a browser, so fill
  `stat` on the maps entry yourself and it will appear on the page.
*/
window.PROFILES = [
  { id: "linkedin", name: "LinkedIn", handle: "simplymanas-in", url: "https://www.linkedin.com/in/simplymanas-in/", what: "Career, posts and #MindMapMondays", group: "work" },
  { id: "github", name: "GitHub", handle: "simplymanas", url: "https://github.com/simplymanas", what: "Open source, MCP Master Tester, mind maps", group: "work" },
  { id: "dzone", name: "DZone", handle: "Manas Dash · Core", url: "https://dzone.com/authors/simplymanas", what: "Long-form articles on AI, data and craft", group: "writing" },
  { id: "medium", name: "Medium", handle: "simplymanas", url: "https://medium.com/simplymanas", what: "MCP research, system design guides", group: "writing" },
  { id: "devto", name: "DEV", handle: "simplymanas", url: "https://dev.to/simplymanas", what: "Notes, mind maps and the MCP scorecard", group: "writing" },
  { id: "youtube", name: "YouTube", handle: "@simplymanas-in", url: "https://www.youtube.com/@simplymanas-in", what: "Shorts, demos and travel", group: "social" },
  { id: "x", name: "X", handle: "@simplymanas", url: "https://x.com/simplymanas", what: "Quick thoughts", group: "social" },
  { id: "instagram", name: "Instagram", handle: "@simplymanas", url: "https://www.instagram.com/simplymanas/", what: "Thoughtful living, simplified", group: "social" },
  { id: "facebook", name: "Facebook", handle: "simplymanas", url: "https://www.facebook.com/simplymanas", what: "Friends and family", group: "social" },
  { id: "maps", name: "Google Maps", handle: "Local Guide", url: "https://www.google.com/maps/contrib/112642304877289692214", what: "Reviews and photos of places I’ve been", stat: "", group: "social" },
  { id: "unsplash", name: "Unsplash", handle: "@simplymanas", url: "https://unsplash.com/@simplymanas", what: "Free photos", group: "photos" },
  { id: "500px", name: "500px", handle: "simplymanas", url: "https://500px.com/simplymanas", what: "Photography", group: "photos" },
  { id: "quora", name: "Quora", handle: "Manas Dash", url: "https://www.quora.com/profile/Manas-Dash-1", what: "Answers", group: "writing" },
  { id: "aboutme", name: "about.me", handle: "simplymanas", url: "https://about.me/simplymanas", what: "One-page card", group: "work" }
];
