import { useState } from "react";

const PROFILE = {
  name: "Saru Chandrikha T",
  role: "Software Developer",
  email: "saruraj1502@gmail.com",
  phone: "+919363286335",
  city: "Chennai, Tamil Nadu",
  linkedin: "https://www.linkedin.com/in/saru-chandrikha", // paste your LinkedIn URL
  github: "https://github.com/saruchandrikha", // paste your GitHub URL
  instagram: "#", // paste your Instagram URL
  resume: "/resume.pdf", // put your PDF in /public
  photo: "/profile.jpg", // put profile.jpg in /public
};

const NAV = ["About", "Journey", "Projects", "Skills", "Education", "Contact"];

const STATS = [
  ["6", "HMS modules built"],
  ["2", "Developer roles"],
  ["3", "Personal projects"],
  ["8.5", "CGPA in MCA and BCA"],
];

const SERVICES = [
  { icon: "🖥️", title: "Frontend development", text: "Responsive, fast interfaces in React.js, Tailwind CSS, Bootstrap, and jQuery." },
  { icon: "⚙️", title: "Backend development", text: "APIs and business logic with PHP (CodeIgniter 3 and 4, Laravel), Node.js, and Express." },
  { icon: "🗄️", title: "Database design", text: "Schemas, queries, and reports in MySQL and MongoDB for billing, bookings, and accounts." },
  { icon: "🎨", title: "UI and UX design", text: "Screens and reusable design systems prototyped in Figma before they are coded." },
];

const MODULES = [
  { name: "Banquet Management", text: "Event booking, package creation, guest menu planning, event scheduling, banquet billing, advance payments, split bills, GST, and revenue and occupancy forecasting." },
  { name: "Booking Engine", text: "Online hotel booking with room availability, reservations, booking management, and Razorpay payment gateway integration." },
  { name: "Sky Channels", text: "Channel manager with OTA integrations, room and rate mapping, bulk rate and inventory updates, and booking synchronization." },
  { name: "Sky Books", text: "Tally-style accounting app built with React.js and Laravel: ledgers, chart of accounts, voucher entry, journal entries, and reconciliation." },
  { name: "Cab Connect", text: "Cab reservations, driver assignment, trip billing, and seamless integration with guest booking flows (Node.js, React.js)." },
  { name: "MIS Module", text: "Centralized reporting, revenue analysis, and business intelligence dashboards to support decision-making." },
];

const PROJECTS = [
  { name: "Lawyer Online Appointment", stack: ["React", "Node.js", "MongoDB", "JWT"], points: ["Deployed an online legal appointment platform with a seamless booking experience.", "Secure registration and login, with JWT token authentication and protected routes through middleware.", "MongoDB with Mongoose stores client information and consultation history."] },
  { name: "Agriculture E-commerce Platform", stack: ["PHP", "MySQL"], points: ["Designed and coded a marketplace where farmers and buyers trade agricultural products online.", "MySQL database for users, product listings, orders, and transaction history.", "Simple interfaces for browsing and searching products."] },
  { name: "Travels Booking App", stack: ["Figma", "UI/UX"], points: ["Recreated a bus booking app layout in Figma to sharpen UI and UX skills.", "Built a design system of reusable components and styles for consistency.", "Worked with developers to keep the design feasible to implement."] },
];

const SKILLS = [
  ["Frontend", ["HTML", "CSS", "jQuery", "React.js", "Bootstrap", "Tailwind CSS"]],
  ["Backend", ["CodeIgniter 3 and 4", "Laravel (Intermediate)", "Node.js", "Express.js"]],
  ["Languages", ["JavaScript", "PHP", "Python (Intermediate)", "C (Intermediate)"]],
  ["Databases", ["MySQL", "MongoDB"]],
  ["Design and CMS", ["Figma", "WordPress (Intermediate)"]],
  ["Soft skills", ["Problem-solving", "Teamwork", "Adaptability"]],
];

const EDU = [
  ["MCA", "2024", "Jamal Mohamed College (Bharathidasan University)", "8.5 CGPA"],
  ["BCA", "2022", "Jamal Mohamed College (Bharathidasan University)", "8.5 CGPA"],
  ["HSC", "2019", "R.S.K Higher Secondary School", "State board"],
  ["SSLC", "2017", "R.S.K Higher Secondary School", "CBSE"],
];

const CERTS = ["Full Stack Development, Whytap, Chennai", "Internship in Web Development", "Diploma in Computer Applications"];

const Icon = ({ name, className = "h-6 w-6" }) => {
  if (name === "LinkedIn")
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
      </svg>
    );
  if (name === "GitHub")
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
};

const SOCIALS = [
  ["LinkedIn", PROFILE.linkedin],
  ["GitHub", PROFILE.github],
  ["Instagram", PROFILE.instagram],
];

const TONES = {
  dark: {
    bg: "bg-[#0d1a33]", h: "text-white", p: "text-slate-300", muted: "text-slate-400", strong: "text-white",
    card: "border-[#2a4574] bg-[#152a4f] hover:border-sky-400/60", accent: "text-sky-300", bar: "bg-sky-400",
    chip: "border-sky-400/30 bg-sky-400/10 text-sky-200", line: "border-sky-400/40", dot: "border-sky-400 bg-[#0d1a33]",
    input: "border-white/10 bg-[#082f49] text-white placeholder-slate-500 focus:border-sky-400",
  },
  light: {
    bg: "bg-[#cdecfd]", h: "text-[#082f49]", p: "text-[#0c4a6e]", muted: "text-[#075985]", strong: "text-[#082f49]",
    card: "border-sky-300 bg-white shadow-sm hover:border-sky-600", accent: "text-sky-700", bar: "bg-sky-600",
    chip: "border-sky-600/30 bg-sky-600/10 text-sky-900", line: "border-sky-500/50", dot: "border-sky-500 bg-[#cdecfd]",
    input: "border-sky-300 bg-white text-slate-900 placeholder-slate-400 focus:border-sky-600",
  },
};

const Chip = ({ t, children }) => (
  <span className={`rounded-full border px-3 py-1 text-xs font-medium ${t.chip}`}>{children}</span>
);

const Section = ({ id, title, sub, tone, children }) => {
  const t = TONES[tone];
  return (
    <section id={id} className={`scroll-mt-16 py-20 ${t.bg}`}>
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-12">
          <h2 className={`text-3xl font-bold sm:text-4xl ${t.h}`}>{title}</h2>
          <div className={`mt-3 h-1 w-14 rounded ${t.bar}`} />
          {sub && <p className={`mt-4 max-w-xl ${t.muted}`}>{sub}</p>}
        </div>
        {children(t)}
      </div>
    </section>
  );
};

export default function App() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const d = TONES.dark;
  const B = ({ t, children }) => <strong className={`font-semibold ${t.strong}`}>{children}</strong>;

  const send = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen scroll-smooth font-[Roboto,ui-sans-serif,system-ui,sans-serif] antialiased selection:bg-sky-400/30">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0d1a33]/95 text-slate-300 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#home" className="text-lg font-bold text-white">Saru<span className="text-sky-400">.</span></a>
          <ul className="hidden gap-8 text-sm md:flex">
            {NAV.map((n) => (
              <li key={n}><a href={`#${n.toLowerCase()}`} className="transition hover:text-sky-300">{n}</a></li>
            ))}
          </ul>
          <a href={PROFILE.resume} download className="hidden rounded-full bg-sky-400 px-5 py-2 text-sm font-semibold text-[#071426] transition hover:bg-sky-300 md:block">Resume</a>
          <button className="rounded-md border border-white/20 px-3 py-1.5 text-sm md:hidden" onClick={() => setOpen(!open)} aria-expanded={open}>
            {open ? "Close" : "Menu"}
          </button>
        </nav>
        {open && (
          <ul className="border-t border-white/10 px-5 py-3 md:hidden">
            {NAV.map((n) => (
              <li key={n}><a href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)} className="block py-2">{n}</a></li>
            ))}
          </ul>
        )}
      </header>

      <main>
        {/* 1 · DARK · Hero */}
        <section id="home" className={`${d.bg} py-16 text-slate-300 md:py-24`}>
          <div className="mx-auto max-w-6xl px-5">
            <div className="grid items-center gap-12 md:grid-cols-2">
              <div>
                <p className="inline-block rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-1.5 text-sm text-sky-200">Open to new opportunities</p>
                <h1 className="mt-5 text-4xl font-bold leading-tight text-white sm:text-6xl">
                  Hi, I’m <span className="text-sky-400">Saru Chandrikha</span>
                </h1>
                <p className="mt-4 text-xl text-slate-200">{PROFILE.role} in {PROFILE.city}</p>
                <p className="mt-4 max-w-lg text-slate-400">I build modern, user-friendly, and scalable applications, from hotel management and booking engines to accounting software.</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="#projects" className="rounded-full bg-sky-400 px-6 py-3 font-semibold text-[#071426] transition hover:bg-sky-300">View my work</a>
                  <a href="#contact" className="rounded-full border border-white/20 px-6 py-3 font-medium text-white transition hover:border-sky-400 hover:text-sky-300">Contact me</a>
                </div>
              </div>
              <div className="mx-auto w-full max-w-md">
                <div className="rounded-[2rem] border border-sky-400/30 bg-white p-2 shadow-[0_0_60px_-15px_rgba(56,189,248,0.5)]">
                  <img src={PROFILE.photo} alt="Illustration of Saru Chandrikha working at a computer" className="w-full rounded-[1.5rem]" />
                </div>
              </div>
            </div>
            {/* <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
              {STATS.map(([n, label]) => (
                <div key={label} className={`rounded-2xl border p-6 text-center ${d.card}`}>
                  <div className="text-4xl font-bold text-sky-400">{n}</div>
                  <div className="mt-1 text-sm text-slate-300">{label}</div>
                </div>
              ))}
            </div> */}
          </div>
        </section>

        {/* 2 · LIGHT · About */}
        <Section id="about" title="About me" tone="light">
          {(t) => (
            <div className="grid gap-10 md:grid-cols-5">
              <div className={`space-y-5 text-lg leading-relaxed md:col-span-3 ${t.p}`}>
                <p>Hi, I’m <B t={t}>Saru Chandrikha</B>, a passionate <B t={t}>Software Developer</B> with a strong focus on building modern, user-friendly, and scalable applications.</p>
                <p>I enjoy turning ideas into reality through clean code and creative design. Over the years, I’ve gained experience in <B t={t}>PHP, CodeIgniter, React, Laravel, Node.js, SQL, and Tailwind CSS</B>. I’m always eager to learn new technologies to stay ahead in this fast-evolving field.</p>
                <p>Beyond coding, I value <B t={t}>collaboration, problem-solving, and continuous growth</B>. I believe in writing code that not only works but also makes life easier for the people who use it.</p>
                <p>I’m excited to contribute my skills to meaningful projects and grow with innovative teams. 🚀</p>
              </div>
              <div className="space-y-4 md:col-span-2">
                {[["Location", PROFILE.city], ["Email", PROFILE.email], ["Phone", PROFILE.phone], ["Languages", "English, Tamil"]].map(([k, v]) => (
                  <div key={k} className={`rounded-xl border px-5 py-4 ${t.card}`}>
                    <div className={`text-xs ${t.muted}`}>{k}</div>
                    <div className={`mt-0.5 break-words font-medium ${t.strong}`}>{v}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Section>

        {/* 3 · DARK · What I do */}
        <Section id="services" title="What I do" tone="dark">
          {(t) => (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICES.map((s) => (
                <div key={s.title} className={`rounded-2xl border p-6 transition hover:-translate-y-1 ${t.card}`}>
                  <div className="text-3xl" aria-hidden="true">{s.icon}</div>
                  <h3 className={`mt-4 text-lg font-semibold ${t.h}`}>{s.title}</h3>
                  <p className={`mt-2 text-sm leading-relaxed ${t.muted}`}>{s.text}</p>
                </div>
              ))}
            </div>
          )}
        </Section>

        {/* 4 · LIGHT · Journey */}
        <Section id="journey" title="💼 Professional journey" tone="light">
          {(t) => (
            <div className={`space-y-10 border-l-2 pl-6 sm:pl-8 ${t.line}`}>
              <article className="relative">
                <span className={`absolute -left-[2.15rem] top-1.5 h-4 w-4 rounded-full border-2 sm:-left-[2.65rem] ${t.dot}`} />
                <h3 className={`text-2xl font-semibold ${t.h}`}>Software Developer</h3>
                <p className={`mt-1 text-lg ${t.p}`}>Raspberry Info Systems, Chennai</p>
                <p className={`text-sm ${t.accent}`}>Feb 2025 – Present</p>
                <ul className={`mt-4 list-disc space-y-3 pl-5 marker:text-sky-500 ${t.p}`}>
                  <li>Developed and maintained a comprehensive <B t={t}>Hotel Management System (HMS)</B> using <B t={t}>PHP (CodeIgniter 3/4)</B> and <B t={t}>JavaScript</B>, supporting room booking, guest management, billing, and reporting.</li>
                  <li>Designed and integrated domain-specific modules to extend HMS capabilities (below).</li>
                  <li>Improved system efficiency and scalability, enabling hotels to streamline operations and enhance the guest experience.</li>
                </ul>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {MODULES.map((m) => (
                    <div key={m.name} className={`rounded-xl border p-5 transition ${t.card}`}>
                      <h4 className={`font-semibold ${t.accent}`}>{m.name}</h4>
                      <p className={`mt-2 text-sm leading-relaxed ${t.p}`}>{m.text}</p>
                    </div>
                  ))}
                </div>
              </article>
              <article className="relative">
                <span className={`absolute -left-[2.15rem] top-1.5 h-4 w-4 rounded-full border-2 sm:-left-[2.65rem] ${t.dot}`} />
                <h3 className={`text-2xl font-semibold ${t.h}`}>Full Stack Development Intern</h3>
                <p className={`mt-1 text-lg ${t.p}`}>Why Global Services, Chennai</p>
                <p className={`text-sm ${t.accent}`}>Jul 2024 – Jan 2025</p>
                <ul className={`mt-4 list-disc space-y-3 pl-5 marker:text-sky-500 ${t.p}`}>
                  <li>Used <B t={t}>React.js</B> for dynamic, responsive interfaces and <B t={t}>Node.js and PHP</B> for back-end development.</li>
                  <li>Worked with senior developers on user-friendly features, API integration, and performance.</li>
                  <li>Handled server-side work, database integration, testing, and debugging.</li>
                </ul>
              </article>
            </div>
          )}
        </Section>

        {/* 5 · DARK · Projects */}
        <Section id="projects" title="Projects" sub="Things I designed and built on my own." tone="dark">
          {(t) => (
            <div className="grid gap-6 lg:grid-cols-3">
              {PROJECTS.map((p) => (
                <article key={p.name} className={`flex flex-col rounded-2xl border p-6 transition hover:-translate-y-1 ${t.card}`}>
                  <h3 className={`text-xl font-semibold ${t.h}`}>{p.name}</h3>
                  <div className="mt-3 flex flex-wrap gap-2">{p.stack.map((s) => <Chip key={s} t={t}>{s}</Chip>)}</div>
                  <ul className={`mt-4 flex-1 list-disc space-y-2 pl-5 text-sm leading-relaxed marker:text-sky-400 ${t.p}`}>
                    {p.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          )}
        </Section>

        {/* 6 · LIGHT · Skills */}
        <Section id="skills" title="Skills" tone="light">
          {(t) => (
            <div className="grid gap-5 md:grid-cols-2">
              {SKILLS.map(([group, items]) => (
                <div key={group} className={`rounded-2xl border p-6 ${t.card}`}>
                  <h3 className={`mb-4 font-semibold ${t.h}`}>{group}</h3>
                  <div className="flex flex-wrap gap-2">{items.map((s) => <Chip key={s} t={t}>{s}</Chip>)}</div>
                </div>
              ))}
            </div>
          )}
        </Section>

        {/* 7 · DARK · Education */}
        <Section id="education" title="Education and certificates" tone="dark">
          {(t) => (
            <>
              <div className="grid gap-5 md:grid-cols-2">
                {EDU.map(([deg, year, school, note]) => (
                  <div key={deg} className={`rounded-2xl border p-6 ${t.card}`}>
                    <div className="flex items-baseline justify-between">
                      <h3 className={`text-xl font-semibold ${t.h}`}>{deg}</h3>
                      <span className={`text-sm font-medium ${t.accent}`}>{year}</span>
                    </div>
                    <p className={`mt-2 ${t.p}`}>{school}</p>
                    <p className={`text-sm ${t.muted}`}>{note}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">{CERTS.map((c) => <Chip key={c} t={t}>🎓 {c}</Chip>)}</div>
            </>
          )}
        </Section>

        {/* 8 · LIGHT · Contact */}
        <Section id="contact" title="Get in touch" sub="Have a project or role in mind? Send me a message." tone="light">
          {(t) => (
            <div className="grid gap-8 md:grid-cols-2">
              <div className="space-y-4">
                {[["Email", PROFILE.email, `mailto:${PROFILE.email}`], ["Phone", PROFILE.phone, `tel:${PROFILE.phone}`], ["LinkedIn", "saru-chandrikha", PROFILE.linkedin]].map(([k, v, href]) => (
                  <a key={k} href={href} className={`block rounded-xl border px-5 py-4 transition ${t.card}`}>
                    <div className={`text-xs ${t.muted}`}>{k}</div>
                    <div className={`font-medium ${t.strong}`}>{v}</div>
                  </a>
                ))}
              </div>
              <form onSubmit={send} className="space-y-4">
                {[["name", "Your name", "text"], ["email", "Your email", "email"]].map(([k, ph, type]) => (
                  <input key={k} required type={type} placeholder={ph} value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} className={`w-full rounded-lg border px-4 py-3 outline-none ${t.input}`} />
                ))}
                <textarea required rows={5} placeholder="Your message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={`w-full rounded-lg border px-4 py-3 outline-none ${t.input}`} />
                <button type="submit" className="rounded-full bg-[#0d1a33] px-7 py-3 font-semibold text-white transition hover:bg-[#152a4f]">Send message</button>
              </form>
            </div>
          )}
        </Section>
        {/* Connect with me */}
        <section className="bg-[#152a4f] py-14">
          <div className="mx-auto max-w-6xl px-5">
            <div className="flex items-center gap-5">
              <h2 className="whitespace-nowrap text-sm font-bold uppercase tracking-[0.25em] text-sky-100 sm:text-base">Connect with me</h2>
              <span className="h-px flex-1 bg-white/20" />
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              {SOCIALS.map(([name, href]) => (
                <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name}
                  className="flex h-16 w-16 items-center justify-center rounded-2xl border border-sky-200/50 text-sky-100 transition hover:border-sky-400 hover:bg-sky-400 hover:text-[#071426]">
                  <Icon name={name} className="h-7 w-7" />
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0a1429] px-5 py-14 text-center">
        <div className="text-4xl font-extrabold tracking-tight text-sky-50">SARU</div>
        <p className="mt-5 text-lg font-bold uppercase tracking-[0.2em] text-slate-400">Full-stack developer</p>
        <p className="mt-4 flex items-center justify-center gap-2 uppercase tracking-[0.15em] text-slate-400">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
            <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
            <circle cx="12" cy="9.5" r="2.5" />
          </svg>
          Chennai, India
        </p>
        <div className="mt-8 flex justify-center gap-4">
          {SOCIALS.map(([name, href]) => (
            <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-sky-50 transition hover:border-sky-400 hover:text-sky-400">
              <Icon name={name} className="h-5 w-5" />
            </a>
          ))}
        </div>
        <div className="mx-auto mt-10 max-w-6xl border-t border-white/15 pt-8">
          <p className="text-sm font-bold uppercase tracking-[0.15em] text-slate-400">© {new Date().getFullYear()} Saru Chandrikha T. All rights reserved.</p>
          <p className="mt-5 text-sm font-bold uppercase tracking-[0.15em] text-slate-400">
            Designed and developed with curiosity <span className="ml-2 text-sky-400">✳</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
