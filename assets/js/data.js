/*
  All content for the site lives in this file.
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
  url: "https://simplymanas.github.io/simplymanas/",
  tagline:
    "Software development manager at Tesco Technology, 21 years in software. I write about AI in real systems, MCP, system design and the habits that make good engineers.",
  email: "simplymanas@gmail.com",
  updated: "2027-01-01",
  // Three pieces to lead with on the home page.
  flagship: ["sdd-every-gap", "mcp-78-servers", "how-upi-works"],
  // GoatCounter site code for visitor counts (no cookies). Sign up free at
  // https://www.goatcounter.com, choose a code, and put it here, e.g. "simplymanas".
  // Leave empty to turn analytics off.
  goatcounter: "simplymanas",
  // New posts on these feeds are added to the site by tools/prerender.js (weekly, and on
  // every push), into assets/js/posts-auto.js. Only posts published on or after `since`
  // are picked up. To curate one (section, summary, takeaways), copy it into POSTS below;
  // to hide one, put its URL in `ignore`.
  autoImport: {
    devto: "simplymanas",           // https://dev.to/simplymanas
    medium: "simplymanas",          // https://medium.com/simplymanas (publication)
    since: "2026-12-24",
    ignore: []
  }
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
    id: "sdd-every-gap",
    section: "ai",
    source: "dev.to",
    date: "2026-12-28",
    short: "Spec gaps",
    title: "Every gap in your spec is a decision your coding agent makes for you",
    url: "https://dev.to/simplymanas/every-gap-in-your-spec-is-a-decision-your-coding-agent-makes-for-you-59gp",
    roles: ["engineer", "senior", "architect", "lead"],
    why: "Leave a case unsaid and the agent picks an answer, perhaps a different one after the next refactor, and never tells you.",
    gist:
      "Part 1 of a series on spec-driven development. It walks through the nine parts of a one-page spec, from non-goals and tie-breaks to properties and a change policy, says what goes wrong without each, and ends with a template to copy.",
    takeaways: [
      "Give every rule an ID and an example, so scenarios and tests can point back to it.",
      "Write tie-breaks down: when two rules both match, say which one wins.",
      "State the “always” and “never” rules as properties; they become tests that search for inputs you didn’t imagine."
    ],
    ask: "Which case in our last feature did the code decide because the spec didn’t?"
  },
  {
    id: "sdd-cucumber-half",
    section: "ai",
    source: "dev.to",
    date: "2027-01-01",
    short: "BDD + SDD",
    title: "Your Cucumber suite is half an AI spec. Here’s the other half.",
    url: "https://dev.to/simplymanas/your-cucumber-suite-is-half-an-ai-spec-heres-the-other-half-4aif",
    roles: ["engineer", "senior", "architect"],
    why: "If your team already writes Gherkin, you’ve been doing half of spec-driven development for years.",
    gist:
      "Part 2 of the series. Feature files already hold the rules and examples; a short spec.md next to them holds what Gherkin can’t: non-goals, valid inputs, rules that hold for every input, constraints and who may change what. Comes with a runnable project.",
    takeaways: [
      "Keep your feature files, add a spec.md for the rest, and tag scenarios with rule IDs.",
      "Without await, a fast-check property test shows a green tick and never runs.",
      "Break your code on purpose and watch the right test fail. If a test has never failed, you don’t know that it can."
    ],
    ask: "Which of our scenarios would still pass if the code were wrong?"
  },
  {
    id: "sdd-design-doc",
    section: "ai",
    source: "Medium",
    date: "2027-01-01",
    short: "Spec to build",
    title: "From spec to green build: a spec-driven project, one document at a time",
    url: "https://medium.com/simplymanas/from-spec-to-green-build-a-spec-driven-project-one-document-at-a-time-0566f3008de8",
    roles: ["senior", "architect", "lead"],
    why: "The boring middle of spec-driven development: the documents a team would actually review, and which mistake each one stops.",
    gist:
      "One autoscaler rule taken from a spec through a design doc, tasks and Gherkin scenarios to code, with a CI check that every rule has a test. Then the code is broken on purpose: all 15 scenarios pass with one bug, and a property test catches it.",
    takeaways: [
      "Write the rejected alternatives down, so nobody, person or agent, proposes them again.",
      "Each layer caught a bug the others missed: examples, properties and the traceability check.",
      "Start with one rule people argue about, and keep the spec to a page."
    ],
    ask: "What does our design doc say we rejected, and why?"
  },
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
    takeaways: [
      "Caching trades space for time. Pick an access pattern on purpose: write-through, write-around or write-back.",
      "LRU eviction is a hash table plus a doubly linked list; it ignores how often a key is used, which a count-min sketch can fix.",
      "RAM is lost on restart, so plan for snapshots, replicas and consistent hashing from the start."
    ],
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
    takeaways: [
      "Dependency injection is the core idea: the container creates your objects and wires what they depend on.",
      "The annotations fall into families: context configuration, stereotypes, Spring MVC, transactions and REST.",
      "Spring Boot adds auto-configuration, starter projects, an embedded server and Actuator for production checks."
    ],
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

/* Site menu. The first six appear in the top bar on wide screens; all appear in the side menu. */
window.NAV = [
  { id: "work", name: "Work", href: "work.html", top: true, blurb: "What I do, how I think about architecture, and a case study." },
  { id: "blog", name: "Writing", href: "blog.html", top: true, blurb: "Articles and videos, newest first." },
  { id: "collection", name: "My collection", href: "collection.html", blurb: "Every piece with a summary, to read and keep track of." },
  { id: "opensource", name: "Open source", href: "opensource.html", top: true, blurb: "MCP Master Tester and the other tools I build in the open." },
  { id: "giving", name: "Giving back", href: "giving-back.html", top: true, blurb: "Free computer and AI classes for government schools and offices, and for people who help those in need." },
  { id: "storytelling", name: "Storytelling", href: "storytelling.html", blurb: "Tech Tales comics, Back to Basics visuals, videos and photos." },
  { id: "about", name: "About", href: "about.html", top: true, blurb: "My story, life beyond work, and how to reach me." },
  { id: "contact", name: "Contact", href: "about.html#contact", top: true }
];
window.NAV_EXTRA = [
  { id: "home", name: "Home", href: "index.html" }
];

/* Photo slider: my own photos from 500px.com/simplymanas (camera watermarks cropped). `home` marks the five on the home page. */
window.PHOTOS = [
  { src: "assets/img/photos/sunset.webp", title: "Sunset near Lake", home: true, url: "https://500px.com/photo/rypIArlE14Q" },
  { src: "assets/img/photos/deep-breath.webp", title: "Deep breath", home: true, url: "https://500px.com/photo/l2LnmUETIkO" },
  { src: "assets/img/photos/white-for-me.webp", title: "White for me", home: true, url: "https://500px.com/photo/0cqSPeZwdfJ" },
  { src: "assets/img/photos/colors.webp", title: "Colors", url: "https://500px.com/photo/BkQyQHIC3a4" },
  { src: "assets/img/photos/tesco-bengaluru.webp", title: "Tesco Bengaluru", url: "https://500px.com/photo/DrmQOPa3hTF" },
  { src: "assets/img/photos/cloud.webp", title: "Cloud", home: true, url: "https://500px.com/photo/58HKC58qqAQ" },
  { src: "assets/img/photos/flowers.webp", title: "Flowers", url: "https://500px.com/photo/zwyJ09ASHuy" },
  { src: "assets/img/photos/imperial.webp", title: "Imperial", home: true, url: "https://500px.com/photo/vScIoZRvr8h" },
  { src: "assets/img/photos/horse.webp", title: "Horse and storm clouds", url: "https://500px.com/photo/nUBJlApVHNv" }
];

/* Photos on Unsplash: unsplash.com/@simplymanas. Originals in img/; web copies in
   assets/img/unsplash/<id>-480.webp and -960.webp. Each links to unsplash.com/photos/<id>. */
window.UNSPLASH = {
  url: "https://unsplash.com/@simplymanas",
  photos: [
    { id: "6Wicq1bGEPk", alt: "A river winding between wooded hills under grey clouds", w: 480, h: 270 },
    { id: "8C6Eah8Jz8s", alt: "Round hay bales in a harvested field under a blue sky with white clouds", w: 480, h: 270 },
    { id: "jifeS8f6TNk", alt: "A suspension bridge across a green river, with boats moored below the cliffs", w: 480, h: 222 },
    { id: "dJvSUNwnAiY", alt: "The sun low over a bay, small boats silhouetted on the water", w: 480, h: 222 },
    { id: "4SLmuCvTeXA", alt: "Pink dahlias in full bloom", w: 480, h: 216 },
    { id: "jWH9cbEu5K4", alt: "The blue prow of a fishing boat with an anchor, on a sandy beach", w: 480, h: 216 },
    { id: "wNtGbfM-1CA", alt: "A narrow road running through moorland hills under a cloudy sky", w: 480, h: 270 },
    { id: "OwOG3g8GnYU", alt: "Magenta and orange zinnias in a flower garden", w: 480, h: 216 },
    { id: "xipvzCyv4VQ", alt: "Sunlight breaking through mist among trees beside a road", w: 480, h: 216 },
    { id: "gSFlIhnUOoc", alt: "A calm, misty lake with small boats moored under an overhanging branch", w: 480, h: 216 },
    { id: "qGFtxMYP7SY", alt: "An aerial view of a reservoir beside fields and a town", w: 480, h: 270 },
    { id: "qZekgExqLWA", alt: "Cattle walking along a road lined with green trees", w: 480, h: 216 },
    { id: "qhAy4spACaI", alt: "A street dog looking sideways in front of a wire fence", w: 480, h: 216 },
    { id: "7kBV3iFzzDU", alt: "White and pink cosmos flowers in long grass, a bee on one of them", w: 480, h: 216 },
    { id: "BMvWSaSQ_5s", alt: "An orange zinnia beside white daisies", w: 480, h: 216 },
    { id: "jwdrvUryRv4", alt: "A heavy cloudy sky over a rocky beach", w: 480, h: 270 },
    { id: "gq6yQ5chR1c", alt: "A fallen tree trunk lying across a green forest floor", w: 480, h: 216 },
    { id: "PZYJ6qnQ2mI", alt: "Monkeys sitting on rocks in thick fog", w: 480, h: 216 },
    { id: "JfT3FwMY_TQ", alt: "Pink and purple crown flowers among broad green leaves", w: 480, h: 216 },
    { id: "IVseJ-bYTgI", alt: "A bare tree silhouetted against a stormy sky", w: 480, h: 216 },
    { id: "1dNI8Aptqok", alt: "A pile of flaky, layered pastries at a sweet shop", w: 480, h: 270 }
  ]
};

/* About me. Facts come from the GitHub profile README and about.me. */
window.ABOUT = {
  intro: [
    "I’m Manas Dash, a software development manager at Tesco Technology in Bengaluru, where I lead a pricing engineering team. I’ve spent 21 years building software hands-on.",
    "My foundation is core computer science: distributed systems, event-driven architecture, API design and system thinking. I’ve spent two decades building systems that are resilient, observable and maintainable at retail scale, serving millions of customers.",
    "AI is a capability I apply through that craft, not instead of it. I’m not training models. I integrate LLMs into production pipelines, design agentic workflows, and make conversational AI a reliable part of distributed systems, the same way Kafka or Redis earn their place."
  ],
  quote: "Good architecture is not about chasing what’s new. It’s about knowing what’s foundational.",
  facts: [
    { label: "Experience", value: "21 years" },
    { label: "Work", value: "Tesco Technology" },
    { label: "Based in", value: "Bengaluru, India" },
    { label: "Education", value: "MCA" }
  ],
  beyond: [
    "I take photos on my phone and share them on 500px and Unsplash.",
    "I post short travel videos on YouTube, from Pondicherry and Yelagiri to Prayagraj and Scotland, and tech explainers, demos and recaps on The System Design Lab.",
    "I take notes as mind maps, and share them as #MindMapMondays.",
    "Ikigai: happiness is the destination. Sharing is the vehicle."
  ],
  focus: [
    "AI-implemented systems: LLMs and agents as reliable parts of production architecture",
    "Distributed architecture: event-driven design, Kafka, Redis, eventual consistency",
    "Engineering leadership: standards, reviews, architectural decision records",
    "Knowledge sharing: writing, open source and mentoring"
  ],
  now: [
    "Leading a pricing engineering team at Tesco Technology: retail-scale distributed systems and AI-implemented solutions.",
    "MCP Master Tester, an open-source testing tool for MCP servers, in my own time.",
    "Writing a series on spec-driven development with coding agents, with a runnable example repo.",
    "Writing about AI integration patterns, agentic workflows and LLMs in production.",
    "Volunteering at Bommenahalli VLPS, a government school near Bengaluru, where I have taught computers to 65 children across all five classes since 2025."
  ],
  stack: [
    { group: "Core", items: ["Java", "Python", "Spring", "Linux", "Git"] },
    { group: "Distributed systems", items: ["Kafka", "Redis", "Kubernetes", "Docker", "AWS"] },
    { group: "AI in systems", items: ["LLM integration", "Conversational AI", "Agentic AI", "MCP"] },
    { group: "Practices", items: ["Microservices", "CI/CD", "Agile", "ADRs"] }
  ],
  askMeAbout: ["System architecture", "Going from senior engineer to architect", "Building in public"],
  collaborate: ["Distributed systems", "AI-implemented systems", "Java", "Python"]
};

/* Open source. `stars` is the count on 23 Dec 2026; the page fetches live counts from GitHub when it can. */
window.PROJECTS = [
  { repo: "mcp-master-tester", name: "MCP Master Tester", featured: true, stars: 7, site: "https://simplymanas.github.io/mcp-master-tester/",
    npm: "mcp-master-tester", scorecard: "https://simplymanas.github.io/mcp-master-tester/scorecard.html", video: "https://www.youtube.com/watch?v=wU5H3hoSfCc", caseStudy: "work.html#case-mcp",
    img: "assets/img/mcp-master-tester-900.webp", imgLarge: "assets/img/mcp-master-tester.webp",
    imgAlt: "MCP Master Tester connected to the MCP reference server: the tool list, a form for the echo tool, its result and the live protocol log",
    tagline: "Test any MCP server before integration. Inspect tools, validate behaviour and catch breaking changes automatically.",
    text: "A local web UI to run any MCP server’s tools, plus lint with a token budget, a smoke test, a breaking-change diff, tool-selection evals and a registry check for CI.",
    // {prs} is the pull-request count from assets/js/stats.js, refreshed every week.
    points: [
      { b: "Auto-generated forms", t: "Every tool gets an interactive form built from its schema, with a live JSON-RPC log." },
      { b: "CI ready", t: "The same lint and smoke test run from the command line or as a GitHub Action." },
      { b: "Lightweight", t: "One dependency, 22 MB installed (MCP Inspector: 100 MB)." },
      { b: "Active development", t: "{prs} pull requests, with merged work from outside contributors." }
    ],
    prs: 100,
    extra: "npx mcp-master-tester" },
  { repo: "tech-lead-shelf", name: "The tech lead's shelf", stars: 0, site: "https://simplymanas.github.io/tech-lead-shelf/", text: "30 engineering posts from the teams who lived them, for SDE-3s, tech leads and managers. Each has a summary, three takeaways and a question for your team, plus tech news refreshed every 6 hours." },
  { repo: "spec-driven-autoscaler", name: "spec-driven-autoscaler", stars: 0, text: "A worked spec-driven example: spec, design doc, 15 Cucumber scenarios, 5 property tests, and a CI guard that stops agents editing tests." },
  { repo: "mind-maps", name: "Mind maps", stars: 88, text: "Notes as mind maps, from articles, trainings and books: SOLID, software design and more. “When you read it later, you will thank yourself.”" },
  { repo: "TechInterviews", name: "TechInterviews", stars: 10, site: "https://simplymanas.github.io/TechInterviews/", text: "Frequently asked questions and reading lists for tech interviews." },
  { repo: "stateless-mcp-demo", name: "stateless-mcp-demo", stars: 0, text: "One MCP tool call across two server instances behind a round-robin load balancer, under the 2026-07-28 spec, plus a UTCP example." },
  { repo: "back-to-basics", name: "Back to Basics", stars: 0, text: "A visual series on fundamentals for engineers at every level. No fluff, no filler." },
  { repo: "software-design", name: "software-design", stars: 4, text: "Ways to design software that scales." },
  { repo: "AwesomeTEDvideos", name: "Awesome TED videos", stars: 3, site: "https://simplymanas.github.io/AwesomeTEDvideos/", text: "A list of TED talks that are really inspiring." },
  { repo: "exciting-prompts", name: "exciting-prompts", stars: 2, text: "One prompt at a time." },
  { repo: "skills-verse", name: "skills-verse", stars: 0, text: "Skills for AI agents." }
];

/* Consulting and teaching. Offers, not a record of past events. */
/* Giving back: free classes only. Unpaid, in my own time, separate from my job. */
window.GIVING = {
  school: {
    name: "Bommenahalli VLPS",
    profile: "https://bvlps.in/team/manas-ranjan-das/",
    smartBoard: "https://bvlps.in/smart-board-teaching/",
    video: "https://bvlps.in/wp-content/uploads/2026/09/BVLPS-Computer-Class.mp4"
  },
  help: [
    { id: "kids", color: "red", who: "Children in government schools", name: "Computer classes",
      lead: "From first clicks to first code, taught on the school’s own smart board or computers.",
      items: ["Using a computer: keyboard, mouse, files and typing", "Staying safe online", "A first taste of coding through games and puzzles"] },
    { id: "teachers", color: "yellow", who: "Teachers in government schools", name: "Teaching with smart boards and AI",
      lead: "Getting more out of the tools already in the classroom.",
      items: ["Smart board lessons that keep children involved", "AI assistants for preparing lessons and worksheets", "What to check, and what never to share"] },
    { id: "offices", color: "green", who: "Government offices", name: "Practical AI for public-sector staff",
      lead: "What AI tools can and can’t do for everyday work.",
      items: ["Drafting letters, summaries and reports faster", "Checking what an AI tool tells you", "Keeping citizens’ data private"] },
    { id: "helpers", color: "black", who: "People who help the needy", name: "Computers and AI for NGOs and volunteers",
      lead: "For charities, shelters, trusts and community groups.",
      items: ["Spreadsheets and forms for donors, volunteers and records", "Free tools that save hours each week", "Simple automation and AI, used responsibly"] }
  ],
  soon: {
    name: "Career guidance and mentorship",
    lead: "Free one-to-one guidance for students and engineers finding their way. I’m shaping it now.",
    hints: ["Choosing a path", "Your first interviews", "Growing into bigger roles"]
  },
  rules: [
    { title: "Always free", text: "No fees and no paid work of any kind." },
    { title: "In my own time", text: "Outside working hours, and separate from my day job." },
    { title: "For those who serve others", text: "Government schools and offices, and groups that help people in need." }
  ]
};

/* Storytelling. */
window.STORIES = {
  techTales: {
    name: "Tech Tales with Manas",
    url: "https://github.com/simplymanas/tech-tales-with-manas",
    text: "Six-panel comics made for Instagram. Mr. Techie, an ordinary engineer at his desk, runs into a real production problem, and a reliability pattern saves the day.",
    episodes: [
      { n: "02", title: "The Circuit Breaker Hero", date: "2026-12-08", img: "assets/img/tech-tales/episode-02.jpg", thumb: "assets/img/tech-tales/episode-02-card.webp", url: "https://github.com/simplymanas/tech-tales-with-manas/blob/main/episodes/002-circuit-breaker-hero.md",
        text: "An inventory service starts failing and requests keep piling up. The circuit breaker steps in: CLOSED, then OPEN to fail fast, then HALF-OPEN to test recovery. It doesn’t repair the service; it stops you calling one that needs time to recover." },
      { n: "01", title: "The Timeout Story", date: "2026-12-05", img: "assets/img/tech-tales/episode-01.jpg", thumb: "assets/img/tech-tales/episode-01-card.webp", url: "https://github.com/simplymanas/tech-tales-with-manas/blob/main/episodes/001-timeout-story.md",
        text: "A shopping app calls a payment service that never answers, and every waiting request slows the whole app down. A five-second timeout lets it stop waiting and retry, fall back or tell the user. Always set a sensible timeout." }
    ]
  },
  backToBasics: {
    name: "Back to Basics",
    url: "https://github.com/simplymanas/back-to-basics",
    text: "“You didn’t forget it. You just needed a reminder.” One-page visuals on fundamentals, explained so simply a 10-year-old can follow.",
    episodes: [
      { n: "01", title: "System Design Patterns", img: "assets/img/back-to-basics-01.jpg", thumb: "assets/img/back-to-basics-01-card.webp", url: "https://github.com/simplymanas/back-to-basics/tree/main/episodes/01-system-design-patterns",
        text: "Four families of patterns on one page: architectural (microservices, layers, events), communication (request-response, pub-sub, gRPC), scalability (load balancing, caching, sharding) and availability (circuit breaker, bulkhead, redundancy)." }
    ]
  },
  videos: [
    { id: "oqrBVXyP3zY", title: "Tech in 2026: 13 numbers you can’t miss", date: "2026-12-31", kind: "Recap" },
    { id: "XXQ25jPZsh0", title: "MCP Master Tester: the complete setup guide", date: "2026-11-15", kind: "Guide" },
    { id: "wU5H3hoSfCc", title: "MCP Master Tester: Test Any MCP Server in One Command", date: "2026-10-18", kind: "Demo" },
    { id: "PMjZxF5PW2M", title: "217M jobs are boarding, 128M cancelled: where jobs go by 2032", date: "2026-12-13", kind: "Short" },
    { id: "DbECj6Yui8Y", title: "Sunrise at Puducherry", date: "2025-10-06", kind: "Travel" },
    { id: "YFA8AoVuyD0", title: "Yelagiri, a hill station in Tamil Nadu", date: "2025-09-10", kind: "Travel" },
    { id: "SIpHdZW_8bQ", title: "Scotland", date: "2025-10-11", kind: "Travel" },
    { id: "bg-R56ZPs9Q", title: "Paradise Beach, Pondicherry", date: "2025-10-06", kind: "Travel" }
  ],
  mindMaps: {
    url: "https://github.com/simplymanas/mind-maps",
    posts: ["caching-mind-map", "spring-mind-map"]
  }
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
  { id: "medium", name: "Medium", handle: "simplymanas", url: "https://medium.com/simplymanas", what: "MCP research, system design guides, spec-driven development", group: "writing" },
  { id: "devto", name: "DEV", handle: "simplymanas", url: "https://dev.to/simplymanas", what: "Notes, mind maps, the MCP scorecard and the spec-driven series", group: "writing" },
  { id: "youtube", name: "YouTube", handle: "@simplymanas-in", url: "https://www.youtube.com/@simplymanas-in", what: "Shorts, demos and travel", group: "social" },
  { id: "systemdesignlab", name: "The System Design Lab", handle: "@TheSystemDesignLab", url: "https://www.youtube.com/@TheSystemDesignLab", what: "Tech explainers, demos and recaps", group: "social" },
  { id: "x", name: "X", handle: "@simplymanas", url: "https://x.com/simplymanas", what: "Quick thoughts", group: "social" },
  { id: "instagram", name: "Instagram", handle: "@simplymanas", url: "https://www.instagram.com/simplymanas/", what: "Thoughtful living, simplified", group: "social" },
  { id: "facebook", name: "Facebook", handle: "simplymanas", url: "https://www.facebook.com/simplymanas", what: "Friends and family", group: "social" },
  { id: "maps", name: "Google Maps", handle: "Local Guide", url: "https://www.google.com/maps/contrib/112642304877289692214", what: "Reviews and photos of places I’ve been", stat: "", group: "social" },
  { id: "unsplash", name: "Unsplash", handle: "@simplymanas", url: "https://unsplash.com/@simplymanas", what: "Free photos", group: "photos" },
  { id: "500px", name: "500px", handle: "simplymanas", url: "https://500px.com/simplymanas", what: "Photography", group: "photos" },
  { id: "quora", name: "Quora", handle: "Manas Dash", url: "https://www.quora.com/profile/Manas-Dash-1", what: "Answers", group: "writing" },
  { id: "aboutme", name: "about.me", handle: "simplymanas", url: "https://about.me/simplymanas", what: "One-page card", group: "work" }
];

/* Fallback quotes, used only when the quote APIs can't be reached. */
window.QUOTES = [
  { text: "Good architecture is not about chasing what’s new. It’s about knowing what’s foundational.", author: "Manas Dash" },
  { text: "Simplicity is prerequisite for reliability.", author: "Edsger W. Dijkstra" },
  { text: "Programs must be written for people to read, and only incidentally for machines to execute.", author: "Harold Abelson" },
  { text: "Premature optimization is the root of all evil.", author: "Donald Knuth" },
  { text: "If you want to go fast, go alone. If you want to go far, go together.", author: "African proverb" },
  { text: "Everything should be made as simple as possible, but not simpler.", author: "Albert Einstein" },
  { text: "First, solve the problem. Then, write the code.", author: "John Johnson" },
  { text: "The best way to predict the future is to invent it.", author: "Alan Kay" },
  { text: "Make it work, make it right, make it fast.", author: "Kent Beck" },
  { text: "The most dangerous phrase in the language is: we’ve always done it this way.", author: "Grace Hopper" },
  { text: "Spectacular achievement is always preceded by unspectacular preparation.", author: "Robert H. Schuller" },
  { text: "Tell me and I forget. Teach me and I remember. Involve me and I learn.", author: "Benjamin Franklin" },
  { text: "Happiness is the destination. Sharing is the vehicle.", author: "Manas Dash" }
];
