import { CinematicFooter } from '@/components/ui/motion-footer'
import { EvervaultCard } from '@/components/ui/evervault-card'
import Hero from './Hero.jsx'

const projects = [
  {
    title: 'AKGEC-PYQ',
    initials: 'PYQ',
    description: 'I built this exam-paper archive in my first year to make it easier for AKGEC students to find previous-year papers. Organizing papers by semester and subject helps students go straight to the courses they’re revising. They can also search for papers and save favorites.',
    technologies: 'HTML · CSS · JavaScript',
    github: 'https://github.com/AlgoAkash/AKGEC-PYQ',
  },
  {
    title: 'HotelHub',
    initials: 'HH',
    description: 'A hotel discovery app I built during my frontend internship. Users can search and filter listings from an external API and open dedicated hotel pages. React Context keeps saved hotels in sync across the listings, details, and favorites pages.',
    technologies: 'React · Tailwind CSS · React Router · Context API',
  },
  {
    title: 'VELORA',
    initials: 'V',
    status: 'In development',
    description: 'I’m building a personal productivity app that brings tasks, focus sessions, habits, and notes into one workspace. It’s where I’m exploring how to structure a larger React app around a daily routine.',
    technologies: 'React · Vite · Tailwind CSS',
  },
  {
    title: 'AwadhLease',
    initials: 'AL',
    status: 'Team project',
    description: 'A hackathon project for landlords and PG operators in Lucknow. Our team explored how property records, tenant onboarding, rent tracking, and maintenance requests could work together in one app.',
    github: 'https://github.com/adeedkhann/AwadhLease',
  },
]

const skills = [
  ['Frontend', 'React, JavaScript, HTML, CSS, Tailwind CSS'],
  ['React development', 'Component composition, hooks, React Router, Context API, REST API integration'],
  ['Programming and databases', 'Java, data structures and algorithms, SQL, MySQL'],
  ['Tools', 'Git, GitHub, Vite, npm, VS Code'],
]

function App() {
  return (
    <div className="dark min-h-dvh bg-black text-stone-50">
      <header className="page-gutters absolute inset-x-0 top-0 z-10 pt-[env(safe-area-inset-top,0px)]">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-3 border-b border-white/15 py-2 sm:py-4">
          <a href="#hero-title" aria-label="Akash Kumar, home" className="inline-flex min-h-11 items-center font-mono text-sm font-semibold tracking-widest text-emerald-200">AK</a>
          <div className="flex flex-wrap items-center gap-x-3 text-sm text-stone-200 sm:gap-x-8">
            <a href="#about" className="inline-flex min-h-11 touch-manipulation items-center hover:text-emerald-300 active:text-emerald-200">About</a>
            <a href="#work" className="inline-flex min-h-11 touch-manipulation items-center hover:text-emerald-300 active:text-emerald-200">Projects</a>
            <a href="#contact" className="inline-flex min-h-11 touch-manipulation items-center hover:text-emerald-300 active:text-emerald-200">Contact</a>
          </div>
        </nav>
      </header>
      <main>
        <Hero />
        <div className="page-gutters border-t border-white/15">
          <div className="mx-auto max-w-7xl divide-y divide-white/15">
            <section id="about" className="grid gap-6 py-16 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:py-24">
              <h2 className="text-3xl font-semibold tracking-tight">About</h2>
              <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-stone-300">
                <p>I’m a pre final-year Computer Science and Information Technology student at Ajay Kumar Garg Engineering College, Ghaziabad. I started building for the web in my first year with a site that made it easier to find previous-year exam papers. Since then, I’ve worked on React projects that taught me how to structure an app, organize shared state, and build interfaces around what users need to do.</p>
                <p>My current focus is frontend development with React, JavaScript, and Tailwind CSS. I also practice data structures and algorithms in Java. I enjoy tracing why a solution works and figuring out what makes a simpler approach worth keeping.</p>
              </div>
            </section>
            <section id="work" className="space-y-8 py-16 sm:py-24">
              <h2 className="text-3xl font-semibold tracking-tight">Featured projects</h2>
              <div className="grid gap-5 sm:grid-cols-2">
                {projects.map(({ title, initials, description, technologies, status, github }) => (
                  <article key={title} className="min-w-0 overflow-hidden rounded-3xl border border-white/15 bg-neutral-950">
                    <div aria-hidden="true" className="overflow-hidden border-b border-white/10 bg-neutral-900">
                      <EvervaultCard text={initials} className="h-40 aspect-auto sm:h-52 lg:h-56" />
                    </div>
                    <div className="p-4 sm:p-6">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                        <h3 className="text-xl font-semibold">{title}</h3>
                        {status && <span className="rounded-full border border-white/15 px-2.5 py-1 text-xs text-stone-300">{status}</span>}
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-stone-300">{description}</p>
                      {technologies && <p className="mt-4 text-xs font-medium text-emerald-200">{technologies}</p>}
                      {github && <a href={github} aria-label={`View ${title} on GitHub`} className="mt-2 inline-flex min-h-11 touch-manipulation items-center text-sm font-medium underline decoration-emerald-300 underline-offset-4 hover:text-emerald-300">GitHub <span aria-hidden="true" className="ml-1">↗</span></a>}
                    </div>
                  </article>
                ))}
              </div>
            </section>
            <section id="experience" className="grid gap-6 py-16 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:py-24">
              <h2 className="text-3xl font-semibold tracking-tight">Experience</h2>
              <div className="max-w-2xl space-y-3">
                <h3 className="text-xl font-semibold">Frontend Development Intern</h3>
                <p className="leading-relaxed text-stone-300">Built HotelHub, a React app that fetches hotel listings from an external API. Implemented search and filtering, hotel detail pages, loading states, and favorites shared across routes through React Context.</p>
              </div>
            </section>
            <section id="skills" className="grid gap-6 py-16 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:py-24">
              <h2 className="text-3xl font-semibold tracking-tight">Skills</h2>
              <dl className="grid gap-5 lg:grid-cols-2">
                {skills.map(([category, tools]) => (
                  <div key={category} className="rounded-2xl border border-white/15 bg-neutral-950 p-5">
                    <dt className="font-semibold text-emerald-200">{category}</dt>
                    <dd className="mt-2 text-sm leading-relaxed text-stone-300">{tools}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <section id="education" className="grid gap-6 py-16 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:py-24">
              <h2 className="text-3xl font-semibold tracking-tight">Education</h2>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">B.Tech in Computer Science and Information Technology</h3>
                <p className="text-stone-300">Ajay Kumar Garg Engineering College, Ghaziabad</p>
                <p className="text-sm text-stone-400">Affiliated with Dr. A.P.J. Abdul Kalam Technical University · Third year</p>
              </div>
            </section>
            <section id="coding-practice" className="grid gap-6 py-16 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:py-24">
              <h2 className="text-3xl font-semibold tracking-tight">Coding practice</h2>
              <p className="max-w-2xl leading-relaxed text-stone-300">I’ve solved 200+ problems on LeetCode and also practice data structures and algorithms on HackerRank, GeeksforGeeks, and other coding platforms. I primarily use Java and enjoy comparing approaches to see how different data structures affect time and space complexity. I also contribute to open-source projects on GitHub.</p>
            </section>
          </div>
        </div>
      </main>
      <CinematicFooter />
    </div>
  )
}

export default App
