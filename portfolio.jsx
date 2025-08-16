import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin, Download, Calendar, Briefcase, Database, BarChart2, PieChart, LineChart, Code, ExternalLink, Sun, Moon, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// =============================
// ANUP – BUSINESS INTELLIGENCE PORTFOLIO (Single-file React)
// • TailwindCSS classes for styling
// • shadcn/ui components for nice UI primitives
// • lucide-react icons
// • Framer Motion animations
// Edit the data objects at the bottom to personalize.
// =============================

export default function Portfolio() {
  const [dark, setDark] = React.useState(true);

  React.useEffect(() => {
    if (dark) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [dark]);

  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-zinc-950 dark:text-zinc-100 transition-colors">
      {/* Top Nav */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-zinc-900/60 border-b border-zinc-200/50 dark:border-zinc-800/50">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <a href="#home" className="font-semibold tracking-tight text-xl">Anup R. Bhagat</a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a className="hover:opacity-80" href="#about">About</a>
            <a className="hover:opacity-80" href="#skills">Skills</a>
            <a className="hover:opacity-80" href="#experience">Experience</a>
            <a className="hover:opacity-80" href="#projects">Projects</a>
            <a className="hover:opacity-80" href="#contact">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" aria-label="Toggle theme" onClick={() => setDark(d => !d)} className="rounded-2xl">
              {dark ? <Sun className="h-5 w-5"/> : <Moon className="h-5 w-5"/>}
            </Button>
            <a href={SITE.resumeUrl} target="_blank" rel="noreferrer">
              <Button className="rounded-2xl"><FileText className="mr-2 h-4 w-4"/>Resume</Button>
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 py-20 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <motion.h1 initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{duration:.6}} className="text-4xl md:text-6xl font-[800] leading-tight tracking-tight">
              Business Intelligence<br/>Developer & Data Analyst
            </motion.h1>
            <p className="mt-5 text-lg text-zinc-600 dark:text-zinc-300 max-w-prose">
              I turn raw data into decisions. I build clean data models, automated pipelines, and crisp dashboards in <strong>Power BI</strong>, <strong>Qlik Sense</strong>, and <strong>Tableau</strong>—backed by SQL & Python.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#projects"><Button className="rounded-2xl">View Projects</Button></a>
              <a href={SITE.github} target="_blank" rel="noreferrer"><Button variant="outline" className="rounded-2xl"><Github className="mr-2 h-4 w-4"/>GitHub</Button></a>
              <a href={SITE.linkedin} target="_blank" rel="noreferrer"><Button variant="outline" className="rounded-2xl"><Linkedin className="mr-2 h-4 w-4"/>LinkedIn</Button></a>
            </div>
            <div className="mt-6 flex items-center gap-4 text-sm text-zinc-600 dark:text-zinc-300">
              <span className="inline-flex items-center"><MapPin className="h-4 w-4 mr-1"/>Berlin, Germany</span>
              <span className="inline-flex items-center"><Calendar className="h-4 w-4 mr-1"/>Open to Work</span>
            </div>
          </div>
          <motion.div initial={{opacity:0, scale:.98}} whileInView={{opacity:1, scale:1}} transition={{duration:.4}} viewport={{ once: true }} className="md:justify-self-end">
            <KPIDashboardPreview />
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-t border-zinc-200/60 dark:border-zinc-800/60">
        <div className="mx-auto max-w-6xl px-4 py-16 grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold">About</h2>
            <p className="mt-2 text-zinc-600 dark:text-zinc-300">Quick snapshot of who I am and how I work.</p>
          </div>
          <div className="lg:col-span-2">
            <Card className="rounded-2xl">
              <CardContent className="p-6 leading-relaxed text-zinc-700 dark:text-zinc-300">
                <p>
                  BI developer with <strong>3+ years</strong> across dashboarding, data modeling, and automation. Comfortable translating business needs into metrics and shipping reliable solutions. I enjoy clean architecture, clear storytelling, and pragmatic tooling.
                </p>
                <ul className="mt-4 list-disc pl-5 space-y-2">
                  <li>Tools: Power BI, Qlik Sense, Tableau, SQL, Python (pandas), Excel, Git, SAP HANA, MySQL</li>
                  <li>Focus: KPI design, semantic models, DAX & Qlik scripting, ETL orchestration, testing, stakeholder enablement</li>
                  <li>Domains: Finance, Operations, Product Analytics, Project Management</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="border-t border-zinc-200/60 dark:border-zinc-800/60">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-2xl font-bold">Core Skills</h2>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((s, i) => (
              <motion.div key={s.title} initial={{opacity:0, y:8}} whileInView={{opacity:1, y:0}} viewport={{ once: true }} transition={{duration:.3, delay: i*0.04}}>
                <Card className="rounded-2xl h-full">
                  <CardHeader className="pb-2">
                    <CardTitle className="flex items-center gap-2 text-base">
                      {s.icon}
                      {s.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0 text-sm text-zinc-600 dark:text-zinc-300">
                    <ul className="list-disc pl-5 space-y-1">
                      {s.points.map(p => <li key={p}>{p}</li>)}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="border-t border-zinc-200/60 dark:border-zinc-800/60">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-2xl font-bold">Experience</h2>
          <div className="mt-8 grid gap-6">
            {experience.map((job, i) => (
              <motion.div key={job.role+job.company} initial={{opacity:0, y:8}} whileInView={{opacity:1, y:0}} viewport={{ once: true }} transition={{duration:.3, delay: i*0.05}}>
                <Card className="rounded-2xl">
                  <CardHeader className="pb-2">
                    <CardTitle className="flex items-center justify-between">
                      <span className="text-lg font-semibold flex items-center gap-2"><Briefcase className="h-4 w-4"/>{job.role} · {job.company}</span>
                      <span className="text-sm font-normal text-zinc-500 dark:text-zinc-400">{job.period}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0 text-sm text-zinc-600 dark:text-zinc-300">
                    <p className="mb-2">{job.summary}</p>
                    <ul className="list-disc pl-5 space-y-1">
                      {job.bullets.map(b => <li key={b}>{b}</li>)}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="border-t border-zinc-200/60 dark:border-zinc-800/60">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Projects</h2>
            <a href={SITE.github} target="_blank" rel="noreferrer" className="text-sm inline-flex items-center gap-1 hover:underline">
              View all on GitHub <ExternalLink className="h-4 w-4"/>
            </a>
          </div>
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            {projects.map((p, i) => (
              <motion.div key={p.title} initial={{opacity:0, y:8}} whileInView={{opacity:1, y:0}} viewport={{ once: true }} transition={{duration:.3, delay: i*0.05}}>
                <Card className="rounded-2xl h-full">
                  <CardHeader>
                    <CardTitle className="text-lg">{p.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-zinc-600 dark:text-zinc-300 space-y-3">
                    <p>{p.description}</p>
                    <div className="flex flex-wrap gap-2 text-xs">
                      {p.tech.map(t => (
                        <span key={t} className="rounded-full border px-2 py-1">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-3 pt-1">
                      {p.links.repo && (
                        <a className="inline-flex items-center gap-1 hover:underline" href={p.links.repo} target="_blank" rel="noreferrer"><Github className="h-4 w-4"/>Repo</a>
                      )}
                      {p.links.demo && (
                        <a className="inline-flex items-center gap-1 hover:underline" href={p.links.demo} target="_blank" rel="noreferrer"><ExternalLink className="h-4 w-4"/>Live</a>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-zinc-200/60 dark:border-zinc-800/60">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-2xl font-bold">Contact</h2>
          <div className="mt-6 grid md:grid-cols-3 gap-6">
            <Card className="rounded-2xl md:col-span-2">
              <CardContent className="p-6 text-sm text-zinc-600 dark:text-zinc-300">
                <p className="mb-4">Want to collaborate or chat? Drop me a line—happy to share more details or a tailored portfolio.</p>
                <div className="flex flex-wrap gap-3">
                  <a href={`mailto:${SITE.email}`}><Button className="rounded-2xl"><Mail className="mr-2 h-4 w-4"/>Email me</Button></a>
                  <a href={SITE.linkedin} target="_blank" rel="noreferrer"><Button variant="outline" className="rounded-2xl"><Linkedin className="mr-2 h-4 w-4"/>LinkedIn</Button></a>
                  <a href={SITE.github} target="_blank" rel="noreferrer"><Button variant="outline" className="rounded-2xl"><Github className="mr-2 h-4 w-4"/>GitHub</Button></a>
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-2xl">
              <CardContent className="p-6 space-y-3 text-sm">
                <div className="flex items-start gap-3"><MapPin className="h-4 w-4 mt-1"/><p>Berlin, Germany</p></div>
                <div className="flex items-start gap-3"><Mail className="h-4 w-4 mt-1"/><a className="hover:underline" href={`mailto:${SITE.email}`}>{SITE.email}</a></div>
                <div className="flex items-start gap-3"><Github className="h-4 w-4 mt-1"/><a className="hover:underline" href={SITE.github} target="_blank" rel="noreferrer">github.com/anup-rb</a></div>
                <div className="flex items-start gap-3"><Linkedin className="h-4 w-4 mt-1"/><a className="hover:underline" href={SITE.linkedin} target="_blank" rel="noreferrer">LinkedIn Profile</a></div>
                <div className="pt-2"><a href={SITE.resumeUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm hover:underline"><Download className="h-4 w-4"/> Download Resume (PDF)</a></div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200/60 dark:border-zinc-800/60">
        <div className="mx-auto max-w-6xl px-4 py-10 text-sm flex flex-col md:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} Anup Ramesh Bhagat · Built with React & Tailwind</p>
          <div className="flex items-center gap-4">
            <a href={SITE.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline"><Github className="h-4 w-4"/>GitHub</a>
            <a href={SITE.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline"><Linkedin className="h-4 w-4"/>LinkedIn</a>
            <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-1 hover:underline"><Mail className="h-4 w-4"/>Email</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ===== Decorative: KPI preview block (simple, lightweight) =====
function KPIDashboardPreview(){
  const tiles = [
    { label: "Revenue", value: "€1.24M", Icon: BarChart2 },
    { label: "Orders", value: "18.2k", Icon: LineChart },
    { label: "Margin", value: "31.6%", Icon: PieChart },
  ];
  return (
    <div className="bg-gradient-to-br from-amber-100 to-rose-100 dark:from-zinc-900 dark:to-zinc-800 p-6 rounded-3xl shadow-sm w-full max-w-md mx-auto">
      <div className="grid grid-cols-3 gap-3">
        {tiles.map(t => (
          <div key={t.label} className="rounded-2xl bg-white/70 dark:bg-zinc-900/70 backdrop-blur p-4 border border-white/30 dark:border-zinc-700/50">
            <div className="text-xs text-zinc-500">{t.label}</div>
            <div className="mt-1 text-xl font-bold">{t.value}</div>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-2xl border border-white/30 dark:border-zinc-700/50 bg-white/70 dark:bg-zinc-900/70 h-28 flex items-end relative overflow-hidden">
        <div className="absolute inset-0 opacity-60">
          {/* tiny sparkline style bars */}
          <svg viewBox="0 0 200 100" className="w-full h-full">
            <polyline fill="none" stroke="currentColor" strokeWidth="3" points="0,80 20,70 40,75 60,50 80,55 100,40 120,48 140,30 160,35 180,20 200,25" className="text-amber-600 dark:text-amber-400"/>
          </svg>
        </div>
      </div>
      <div className="mt-3 text-xs text-zinc-600 dark:text-zinc-400">Sample KPI snapshot · Built with mock data</div>
    </div>
  );
}

// ===== Data (edit me!) =====
const SITE = {
  email: "anup.rb.official@gmail.com",
  github: "https://github.com/anup-rb", // update if different
  linkedin: "https://www.linkedin.com/in/anup-ramesh-bhagat/", // update if different
  resumeUrl: "/Anup_Ramesh_Bhagat_Resume.pdf", // place your PDF at public root or update path
};

const skills = [
  {
    title: "Power BI & DAX",
    icon: <BarChart2 className="h-4 w-4"/>,
    points: [
      "Data modeling with star schemas & calc tables",
      "DAX for measures, time intelligence, row-level security",
      "Deployment pipelines & performance tuning",
    ],
  },
  {
    title: "Qlik Sense",
    icon: <PieChart className="h-4 w-4"/>,
    points: [
      "Qlik scripting (ETL), section access, set analysis",
      "Mashups with HTML/CSS/JS for self-service portals",
      "App optimization and governance",
    ],
  },
  {
    title: "Tableau",
    icon: <LineChart className="h-4 w-4"/>,
    points: [
      "Calculated fields, LOD, actions & parameters",
      "Story points & dashboard composition",
      "Extracts, server, and permissions",
    ],
  },
  {
    title: "SQL & Databases",
    icon: <Database className="h-4 w-4"/>,
    points: [
      "MySQL, SAP HANA, BigQuery basics",
      "Window functions, CTEs, query optimization",
      "Data quality checks & validation",
    ],
  },
  {
    title: "Python for Analytics",
    icon: <Code className="h-4 w-4"/>,
    points: [
      "pandas, numpy for data prep",
      "Automations & report generation",
      "APIs, testing, and Git workflows",
    ],
  },
  {
    title: "Project & Stakeholders",
    icon: <Briefcase className="h-4 w-4"/>,
    points: [
      "Requirements to KPIs, success metrics",
      "Agile delivery & documentation",
      "Workshops & enablement",
    ],
  },
];

const experience = [
  {
    role: "Business Intelligence Developer",
    company: "Lloyds Bank GmbH",
    period: "2022 – 2023",
    summary: "Built dashboards and automated reporting for business stakeholders; improved data quality and sped up decision cycles.",
    bullets: [
      "Designed star-schema models and published semantic layers for self-service",
      "Created Power BI and Qlik Sense dashboards for management KPIs",
      "Validated data with SQL & HANA; introduced test checks before releases",
    ],
  },
  {
    role: "Project Manager / Data Analyst",
    company: "Multiple Clients",
    period: "2019 – 2022",
    summary: "Owned delivery from requirements to deployment across analytics projects.",
    bullets: [
      "Led cross-functional teams; gathered requirements and translated to metrics",
      "Automated reporting via Python & SQL; reduced manual work by 40%",
      "Built mashup apps with Qlik + JS for non-technical stakeholders",
    ],
  },
];

const projects = [
  {
    title: "Operations KPI Suite – Power BI",
    description: "Enterprise-grade dashboard with semantic model, role-based views, and automated refresh via pipelines.",
    tech: ["Power BI", "DAX", "SQL"],
    links: { repo: "https://github.com/anup-rb/powerbi-operations-kpis", demo: "" },
  },
  {
    title: "Qlik Sense Mashup Portal",
    description: "Custom web interface embedding Qlik apps for executives; implemented SSO and fine-grained access.",
    tech: ["Qlik Sense", "JavaScript", "HTML/CSS"],
    links: { repo: "https://github.com/anup-rb/qlik-mashup-portal", demo: "" },
  },
  {
    title: "Warehouse Picks Analysis",
    description: "Exploratory analysis and KPI dashboards on pick volumes by warehouse section and product group.",
    tech: ["Python", "pandas", "Tableau"],
    links: { repo: "https://github.com/anup-rb/warehouse-picks-analysis", demo: "" },
  },
  {
    title: "Automated QA for Dashboards",
    description: "Testing harness to validate data extracts vs. SQL/HANA values before publishing.",
    tech: ["Python", "SQL", "CI/CD"],
    links: { repo: "https://github.com/anup-rb/bi-dashboard-qa", demo: "" },
  },
];
