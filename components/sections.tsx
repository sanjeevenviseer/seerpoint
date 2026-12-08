"use client";

import { type FormEvent, useState } from "react";
import { brand } from "@/lib/brand";

const flowSteps = [
  { index: "01", title: "Envision", detail: "AI roadmaps, value cases and delivery priorities" },
  { index: "02", title: "Enable", detail: "AI-ready data products and modernized systems" },
  { index: "03", title: "Engineer", detail: "Production AI solutions and agentic workflows" },
  { index: "04", title: "Reimagine", detail: "Redesigned business processes and operating models" },
  { index: "05", title: "Evolve", detail: "Governed AI operations and measured improvement" },
];

const proofItems = [
  "Intelligence by design",
  "Engineering at the core",
  "Transformation with purpose",
  "Partnership over dependency",
];

const services = [
  {
    num: "01 / Adopt",
    title: "AI Strategy & Enterprise Adoption",
    body: "A practical AI strategy starts with understanding where intelligence creates value. Enviseer assesses readiness, prioritizes investments and shapes the operating model, then partners with your teams to lead adoption and establish governance.",
    tags: ["AI readiness", "Value discovery", "Roadmaps", "Governance"],
    deliverable: "Deliverables: prioritized AI roadmap, value cases and adoption plan.",
  },
  {
    num: "02 / Engineer",
    title: "AI-Native Products & Agentic Systems",
    body: "From intelligent products and copilots to RAG and multi-agent systems, our engineering teams design, build and integrate AI into real enterprise workflows. Reliability, evaluation and production readiness are integral to delivery.",
    tags: ["GenAI", "Multi-agent systems", "RAG", "Predictive AI"],
    deliverable: "Deliverables: integrated AI applications, evaluation results and deployment assets.",
  },
  {
    num: "03 / Enable",
    title: "Enterprise Data Foundry",
    body: "Trusted enterprise intelligence requires more than a data platform. Our Data Foundry engineering brings together governed data products, semantic layers and knowledge services, making structured and unstructured data accessible to AI and applications.",
    tags: ["Data products", "Knowledge graphs", "Semantic layers", "Governed access"],
    deliverable: "Deliverables: governed data products, retrieval services and AI-ready access.",
  },
  {
    num: "04 / Modernize",
    title: "AI-Led Technology Modernization",
    body: "Modernization should unlock new capability while preserving valuable technology investments. Using AI-assisted discovery, code analysis and testing, we refactor applications, expose reusable APIs and tools, migrate workloads and integrate intelligence into existing systems.",
    tags: ["Legacy modernization", "Cloud-native", "AI-enabled SDLC", "API enablement"],
    deliverable: "Deliverables: modernized components, integration interfaces and migration plans.",
  },
  {
    num: "05 / Reimagine",
    title: "Intelligent Business Process Reengineering",
    body: "The greatest gains often come from redesigning a process rather than automating it as it stands. Enviseer combines process consulting with agentic engineering to build intelligent workflows, incorporating automation, exception handling and human oversight.",
    tags: ["Process intelligence", "Workflow redesign", "Agentic orchestration", "Decision automation"],
    deliverable: "Deliverables: redesigned workflows, working automation and process KPIs.",
  },
  {
    num: "06 / Scale",
    title: "Enterprise AI Platforms & Operations",
    body: "Scaling AI calls for disciplined platform engineering and operational ownership. Our scope covers enterprise AI platforms, deployment pipelines, evaluation, monitoring and security controls, with quality, reliability, latency and cost measured in operation.",
    tags: ["LLMOps / MLOps", "AgentOps", "Evaluation", "AI economics"],
    deliverable: "Deliverables: operational AI platform, controls, dashboards and runbooks.",
  },
];

const foundryLayers = [
  { title: "Governed consumption", detail: "APIs · Retrieval · Access policies · Context services" },
  { title: "Knowledge & semantics", detail: "Business definitions · Knowledge graphs · Vector retrieval" },
  { title: "Trusted data products", detail: "Quality · Lineage · Real-time processing · Data contracts" },
  { title: "Enterprise sources", detail: "Systems of record · Documents · Events · External data" },
];

const architectureLayers = [
  { title: "Enterprise outcomes", detail: "Growth · Efficiency · Experience · Innovation" },
  { title: "Intelligent experiences", detail: "AI-native products · Copilots · Interfaces" },
  { title: "Reimagined business processes", detail: "Human-AI collaboration · Intelligent workflows" },
  { title: "Enterprise intelligence", detail: "Agents · Models · Retrieval · Decision engines" },
  { title: "Modernized technology ecosystem", detail: "APIs · MCP · Events · Applications" },
  { title: "Enterprise Data Foundry", detail: "Data products · Knowledge · Semantics · Context" },
  { title: "Technology foundation", detail: "Cloud · Infrastructure · SaaS · Systems of record" },
];

const partnerSteps = [
  { index: "01", title: "Embed & understand", detail: "Map business workflows, technical constraints and baseline KPIs." },
  { index: "02", title: "Discover & reimagine", detail: "Produce a prioritized backlog, target design and acceptance criteria." },
  { index: "03", title: "Engineer & validate", detail: "Deliver working integrations and evaluate with business users." },
  { index: "04", title: "Scale & evolve", detail: "Deploy, establish operational ownership and track agreed KPIs." },
];

const industries = [
  {
    kicker: "01 · Travel & Hospitality",
    title: "Reimagining the business of experience.",
    body: "Connected guest journeys, intelligent service operations and commercial decisions are the focus of our hospitality engineering. Solutions integrate guest-facing AI, agentic workflows and revenue intelligence with PMS, CRS and CRM ecosystems.",
    tags: ["Intelligent guest journeys", "Agentic operations", "Revenue intelligence"],
  },
  {
    kicker: "02 · Retail & eCommerce",
    title: "Reimagining commerce through intelligence.",
    body: "Our retail and commerce offerings connect conversational commerce, product intelligence and fulfilment workflows with catalogues, inventory and customer data — designed to improve discovery and operational responsiveness.",
    tags: ["Conversational commerce", "Product intelligence", "Fulfilment"],
  },
  {
    kicker: "03 · Healthcare",
    title: "Engineering a more connected healthcare ecosystem.",
    body: "Patient access, document intelligence and administrative efficiency guide our healthcare offerings. Privacy, governed access and appropriate human oversight shape the design and engineering of each solution.",
    tags: ["Patient access", "Document intelligence", "Capacity planning"],
  },
];

const technology = [
  {
    title: "AI models & intelligence",
    detail: "Model evaluation and integration across foundation models, specialized ML and reasoning systems.",
  },
  {
    title: "Agentic engineering",
    detail: "Agent engineering, multi-agent orchestration, tool calling, MCP, A2A and deterministic workflows.",
  },
  {
    title: "Enterprise AI platforms",
    detail: "Cloud-native, model-neutral AI architecture and deployment across AWS, Azure and Google Cloud as appropriate.",
  },
  {
    title: "Knowledge & data engineering",
    detail: "Data product engineering, lakehouse architectures, RAG, vector retrieval, semantic layers and knowledge graphs.",
  },
  {
    title: "AI operations & modern engineering",
    detail: "Operational engineering across LLMOps, MLOps, AgentOps, evaluation, observability, DevSecOps and AI-enabled delivery pipelines.",
  },
];

const whyItems = [
  {
    title: "AI-first by design.",
    body: "An AI-first lens guides opportunity assessment, with deterministic automation used where it delivers greater reliability or value.",
  },
  {
    title: "Engineering at the core.",
    body: "Working software, enterprise integration and reliability validation define engineering progress — not presentations or prototypes alone.",
  },
  {
    title: "Business and technology together.",
    body: "Process redesign, domain requirements and architecture are connected to agreed business KPIs.",
  },
  {
    title: "Independent by choice.",
    body: "Architecture decisions are guided by your requirements, with technology trade-offs made explicit.",
  },
  {
    title: "Partnership over dependency.",
    body: "Your teams receive code, documentation and operational knowledge under agreed ownership terms.",
  },
  {
    title: "Evidence before scale.",
    body: "Baselines, acceptance criteria and evaluation results guide investment and scale decisions.",
  },
];

const startSteps = [
  {
    step: "01",
    title: "Envision together.",
    body: "Collaborative discovery culminating in an opportunity assessment, prioritized AI roadmap and investment recommendations.",
  },
  {
    step: "02",
    title: "Prove together.",
    body: "A working prototype, engineered and evaluated against agreed business and technical criteria.",
    href: "#proof",
    link: "Explore the proof sprint ↓",
  },
  {
    step: "03",
    title: "Build together.",
    body: "End-to-end engineering, integration, testing and deployment of AI solutions, modernized applications and data foundations.",
  },
  {
    step: "04",
    title: "Transform together.",
    body: "An embedded engineering partnership, with Enviseer taking ownership of an agreed transformation backlog alongside your teams.",
  },
];

const sprintWeeks = [
  { week: "Week 01", title: "Frame", body: "Agree the baseline, success criteria, users, data and risk boundaries." },
  { week: "Week 02", title: "Build", body: "Engineer a working prototype with agreed integrations." },
  { week: "Week 03", title: "Test", body: "Evaluate quality, usability, security controls and unit economics." },
  { week: "Week 04", title: "Decide", body: "Present the evidence, limitations and recommended production roadmap." },
];

const contactInterests = [
  "AI strategy and adoption",
  "AI-native products and agents",
  "Enterprise Data Foundry",
  "Technology modernization",
  "Business process reengineering",
  "AI platforms and operations",
  "Forward Deployed Engineering partnership",
  "Something else",
];

function Layer({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="layer">
      <b>{title}</b>
      <span>{detail}</span>
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero" id="home">
      <div className="wrap hero-grid">
        <div>
          <div className="eyebrow">AI-first. Engineering-led. Future-focused.</div>
          <h1>Reimagine what your enterprise can become.</h1>
          <p>
            Enviseer is an AI-first data and technology partner, helping enterprises turn business ambition into
            intelligent products, modernized systems and AI-ready data foundations. Combining strategic consulting,
            deep engineering and business process reengineering, we take ownership of the journey from opportunity to
            production.
          </p>
          <b>Strategic perspective. Engineering depth. Ownership through execution.</b>
          <div className="actions">
            <a className="btn" href="#contact">
              Reimagine with us
            </a>
            <a className="btn outline" href="#services">
              Explore our capabilities
            </a>
          </div>
          <p className="note">
            Seasoned experts attention. Evidence before scale. Your data, your IP, your technology choices.
          </p>
        </div>
        <div className="panel" aria-label="Engineering the intelligent enterprise delivery model">
          <div className="panel-head">
            Engineering the intelligent enterprise <span className="status">Our delivery model</span>
          </div>
          {flowSteps.map((step) => (
            <div className="stage" key={step.index}>
              <span className="num">{step.index}</span>
              <div>
                <b>{step.title}</b>
                <span>{step.detail}</span>
              </div>
            </div>
          ))}
          <div className="line-note">Security · Governance · Evaluation · Business value</div>
        </div>
      </div>
    </section>
  );
}

export function ProofBar() {
  return (
    <div className="strip" aria-label="How Enviseer works">
      <div className="wrap">
        {proofItems.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </div>
  );
}

export function Vision() {
  return (
    <section className="section" id="vision">
      <div className="wrap">
        <div className="eyebrow">What we deliver</div>
        <h2>From AI ambition to enterprise capability.</h2>
        <p className="lead">
          The real opportunity with AI is not simply to automate today’s work, but to create new capabilities for
          tomorrow. Enviseer brings business discovery, technology strategy and engineering together to translate that
          opportunity into an executable transformation.
        </p>
        <p className="lead">
          From reimagining workflows to modernizing applications and building AI-ready data foundations, our
          engagements connect technology decisions to business priorities, with clear ownership and agreed measures of
          success.
        </p>
        <div className="grid">
          <article className="tile">
            <h3>Reimagine.</h3>
            <p>
              Discover high-value opportunities, challenge existing processes and shape a transformation roadmap
              grounded in business value.
            </p>
          </article>
          <article className="tile">
            <h3>Engineer.</h3>
            <p>
              Translate the roadmap into working AI, data and technology solutions. Our teams own design, integration
              and engineering validation.
            </p>
          </article>
          <article className="tile">
            <h3>Transform.</h3>
            <p>Bring solutions into operation, enable your teams and measure adoption, reliability and business impact.</p>
          </article>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section className="section soft" id="services">
      <div className="wrap">
        <div className="eyebrow">What we do</div>
        <h2>Six capabilities. End-to-end execution.</h2>
        <p className="lead">
          Our capabilities connect strategic advisory with hands-on engineering and operational delivery. Each
          engagement is shaped around your business priorities, with clear deliverables and accountability from
          discovery through deployment.
        </p>
        <div className="grid">
          {services.map((service) => (
            <article className="tile" key={service.num}>
              <div className="eyebrow">{service.num}</div>
              <h3>{service.title}</h3>
              <p>{service.body}</p>
              <div className="tags">
                {service.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <p className="deliverable">{service.deliverable}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DataFoundry() {
  return (
    <section className="section" id="foundry">
      <div className="wrap split">
        <div>
          <div className="eyebrow">Enterprise Data Foundry</div>
          <h2>Data Foundries engineered for enterprise intelligence.</h2>
          <p className="lead">
            Enterprise AI is only as useful as the context it can securely access. Enviseer engineers Data Foundries
            that bring fragmented data, documents, events and business knowledge together as trusted, reusable
            services for agents, models, applications and people.
          </p>
          <p className="muted">
            Our engineering scope spans ingestion, transformation, quality, lineage, data contracts, semantic
            modeling, knowledge graphs and retrieval. Secure access and measurable context quality are built into
            delivery, not left for a subsequent phase.
          </p>
          <div className="quote">
            The outcome: trusted data products, discoverable enterprise knowledge and governed AI consumption.
          </div>
        </div>
        <div className="panel">
          <div className="panel-head">
            The Data Foundry <span className="status">Reference architecture</span>
          </div>
          <Layer title="Enterprise intelligence consumers" detail="Agents · Models · Applications · People" />
          <div className="layers">
            {foundryLayers.map((layer) => (
              <Layer key={layer.title} title={layer.title} detail={layer.detail} />
            ))}
          </div>
          <div className="line-note">Security, ownership and governance across every layer</div>
        </div>
      </div>
    </section>
  );
}

export function Architecture() {
  return (
    <section className="section dark" id="architecture">
      <div className="wrap split">
        <div>
          <div className="eyebrow">Our architecture and engineering</div>
          <h2>Engineering intelligence into your enterprise architecture.</h2>
          <p className="lead">
            An intelligent enterprise connects AI-native experiences, agentic workflows and decision engines with its
            existing applications and data foundations. Our architecture and engineering engagements bring these
            layers together around real business requirements.
          </p>
          <p>
            Starting with the existing technology landscape, we design integration boundaries, build reusable
            services and tools, embed security and evaluation, and manage incremental deployment. The objective is
            new capability without unnecessary disruption.
          </p>
          <a className="btn white-btn" href="#contact">
            Explore your next architecture
          </a>
        </div>
        <div className="panel">
          <div className="panel-head">
            Intelligent enterprise <span className="status">Conceptual architecture</span>
          </div>
          <div className="layers">
            {architectureLayers.map((layer) => (
              <Layer key={layer.title} title={layer.title} detail={layer.detail} />
            ))}
          </div>
          <div className="line-note">Cross-cutting governance · Security · Evaluation · Observability</div>
        </div>
      </div>
    </section>
  );
}

export function Partner() {
  return (
    <section className="section" id="partner">
      <div className="wrap split">
        <div>
          <div className="eyebrow">Forward Deployed Engineering</div>
          <h2>We engineer with you, not just for you.</h2>
          <p className="lead">
            Transformation works best when engineering is close to the business. Our Forward Deployed Engineering
            (FDE) model brings AI engineers, architects and domain specialists into your operating context,
            connecting discovery, decision-making and delivery.
          </p>
          <p className="muted">
            Bring us a consequential business or technology challenge, or we kick-off a discovery program to find
            potential opportunities for you, existing within your business.
          </p>
          <p className="muted">
            Together, we will define the opportunity and measures of success, with Enviseer taking ownership of the
            agreed engineering journey from discovery through deployment and continuous improvement.
          </p>
          <div className="quote">
            Embedded in your context. Accountable to agreed outcomes. Committed to building your capabilities.
          </div>
        </div>
        <div className="panel">
          <div className="panel-head">How we work together</div>
          {partnerSteps.map((step) => (
            <div className="stage" key={step.index}>
              <span className="num">{step.index}</span>
              <div>
                <b>{step.title}</b>
                <span>{step.detail}</span>
              </div>
            </div>
          ))}
          <div className="line-note">Joint discovery · Continuous engineering · Shared accountability</div>
        </div>
      </div>
    </section>
  );
}

export function Industries() {
  return (
    <section className="section soft" id="industries">
      <div className="wrap">
        <div className="eyebrow">Where we focus</div>
        <h2>Engineering solutions around your industry.</h2>
        <p className="lead">
          Domain context shapes our architecture, engineering and delivery priorities. Our industry focus brings AI
          and data capabilities to consequential business challenges.
        </p>
        <div className="grid">
          {industries.map((industry) => (
            <article className="tile industry-tile" key={industry.kicker}>
              <div className="eyebrow">{industry.kicker}</div>
              <h3>{industry.title}</h3>
              <p>{industry.body}</p>
              <div className="tags">
                {industry.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Technology() {
  return (
    <section className="section" id="technology">
      <div className="wrap">
        <div className="eyebrow">Technology DNA</div>
        <h2>Intelligence engineered. Not simply integrated.</h2>
        <p className="lead">
          Technology choices should serve the business, not dictate its direction. Our architects and engineers
          select, integrate and operate models, platforms and frameworks based on quality, performance, economics,
          security and maintainability.
        </p>
        {technology.map((row) => (
          <div className="tech" key={row.title}>
            <b>{row.title}</b>
            <span>{row.detail}</span>
          </div>
        ))}
        <p className="mini muted">Technology selection follows each engagement&apos;s requirements and constraints.</p>
      </div>
    </section>
  );
}

export function WhyUs() {
  return (
    <section className="section soft" id="why">
      <div className="wrap">
        <div className="eyebrow">Why Enviseer</div>
        <h2>Ambitious in thinking. Grounded in execution.</h2>
        <p className="lead">
          A transformation partner must bring clarity to complex decisions and remain accountable for execution. Our
          engagements combine strategic perspective, engineering ownership and transparent measures of success, from
          discovery to production.
        </p>
        <div className="grid">
          {whyItems.map((item) => (
            <article className="tile" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Approach() {
  return (
    <section className="section" id="engage">
      <div className="wrap">
        <div className="eyebrow">How to start together</div>
        <h2>Different starting points. One shared ambition.</h2>
        <p className="lead">
          Whether the starting point is a focused engineering assignment or an enterprise transformation, we
          establish scope, deliverables, ownership and success measures together.
        </p>
        <div className="grid four">
          {startSteps.map((step) => (
            <article className="tile" key={step.step}>
              <div className="eyebrow">{step.step}</div>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
              {step.href ? (
                <a className="inline-link" href={step.href}>
                  {step.link}
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProofSprint() {
  return (
    <section className="section soft" id="proof">
      <div className="wrap">
        <div className="eyebrow">The four-week Proof Sprint</div>
        <h2>See working evidence before a larger commitment.</h2>
        <p className="lead">
          A four-week engineering engagement to turn a focused opportunity into working evidence, subject to agreed
          scope, access and data readiness. The outcome is a practical basis to scale, refine or stop.
        </p>
        <div className="grid four">
          {sprintWeeks.map((week) => (
            <article className="tile" key={week.week}>
              <div className="eyebrow">{week.week}</div>
              <h3>{week.title}</h3>
              <p>{week.body}</p>
            </article>
          ))}
        </div>
        <p className="mini muted outputs">
          Typical outputs: prototype · evaluation scorecard · cost and value hypothesis · production architecture ·
          risk and readiness view · scale roadmap. Scope and outputs are agreed before commencement.
        </p>
      </div>
    </section>
  );
}

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const submitButton = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    if (submitButton?.disabled || !form.reportValidity()) return;

    setStatus("sending");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
        signal: controller.signal,
      });
      const result = (await response.json()) as { success?: boolean };
      if (!response.ok || result.success !== true) throw new Error("Submission not confirmed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      window.clearTimeout(timeout);
    }
  };

  return (
    <section className="section dark" id="contact">
      <div className="wrap contact">
        <div>
          <div className="eyebrow">The next chapter starts with a conversation</div>
          <h2>Let&apos;s discover what your enterprise could become.</h2>
          <p className="lead">
            Your next chapter may begin with an AI opportunity, a technology constraint or a business process that
            needs to be reimagined. Enviseer brings strategic consulting, AI and data engineering, and forward
            deployed expertise to turn that ambition into an executable program.
          </p>
          <p>
            Bring us a consequential business or technology challenge. Together, we will define the opportunity and
            measures of success, with Enviseer taking ownership of the agreed engineering journey from discovery
            through deployment and continuous improvement.
          </p>
          <h3>Your ambition. Our engineering. A shared future.</h3>
          <a className="btn white-btn" href="#contact-form">
            Partner with Enviseer
          </a>
          <p className="mini">
            {brand.email} · {brand.location}
          </p>
        </div>
        <div className="panel">
          <h3>Start a conversation</h3>
          <p className="mini muted">Tell us where you would like to begin.</p>
          <form id="contact-form" action="https://api.web3forms.com/submit" method="POST" onSubmit={onSubmit}>
            <input type="hidden" name="access_key" value="7143ab39-ceb3-48b3-897b-d1a0cf52c859" />
            <input type="hidden" name="subject" value="New Business Enquiry - Enviseer" />
            <input type="hidden" name="from_name" value="Enviseer Website" />
            <input type="checkbox" name="botcheck" style={{ display: "none" }} tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <div>
              <label htmlFor="name">Name</label>
              <input id="name" name="name" autoComplete="name" placeholder="Your name" required />
            </div>
            <div>
              <label htmlFor="email">Work email</label>
              <input id="email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required />
            </div>
            <div>
              <label htmlFor="interest">Where should we begin?</label>
              <select id="interest" name="interest" required defaultValue="">
                <option value="">Select a starting point</option>
                {contactInterests.map((interest) => (
                  <option key={interest}>{interest}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="message">Your ambition or challenge</label>
              <textarea id="message" name="message" placeholder="Tell us what you would like to explore." required />
            </div>
            <button className="btn" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending enquiry…" : "Submit enquiry"}
            </button>
            <p className="mini muted" style={{ margin: 0 }}>
              Your details will be processed by Web3Forms and sent to Enviseer to respond to your enquiry. Please do not
              include confidential information.
            </p>
            <p
              id="contact-status"
              role="status"
              aria-live="polite"
              style={{ margin: 0, overflowWrap: "anywhere" }}
              hidden={status === "idle"}
            >
              {status === "sent"
                ? "Thank you for reaching out. Your enquiry has been received. The Enviseer team looks forward to connecting with you."
                : status === "error"
                  ? "We could not confirm your submission. Please try again or email biz@enviseer.com directly."
                  : "Submitting your enquiry…"}
            </p>
            <noscript>
              <p>Submitting will open a confirmation page. You can also email biz@enviseer.com directly.</p>
            </noscript>
          </form>
        </div>
      </div>
    </section>
  );
}
