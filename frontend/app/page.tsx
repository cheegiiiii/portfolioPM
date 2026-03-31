import {client} from '../sanity/lib/client'
import {portfolioQuery} from '../sanity/lib/queries'

export default async function HomePage() {
  const data = await client.fetch(portfolioQuery)

  return (
    <main className="min-h-screen bg-[#f7f3ee] text-[#2b2b2b] scroll-smooth">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-[#d8d1c7] bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#home" className="flex items-center gap-3 hover:opacity-80 transition">
          {data?.logoUrl && (
            <img
              src={data.logoUrl}
              alt="Logo"
              className="h-15 w-15 rounded-full object-cover"
            />
          )}
          <div>
            <p className="text-lg font-bold tracking-wide">
              {data?.siteTitle}
            </p>
            <p className="text-xs text-[#6b645c]">
              Future Educator Portfolio
            </p>
          </div>
        </a>

          <div className="flex gap-8 text-base font-medium text-[#4c4742]">
            <a href="#home" className="hover:text-black transition">
              Home
            </a>
            <a href="#about" className="hover:text-black transition">
              About
            </a>
            <a href="#values" className="hover:text-black transition">
              Values
            </a>
            <a href="#goal" className="hover:text-black transition">
              Goal
            </a>
            <a href="#contact" className="hover:text-black transition">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section
        id="home"
        className="mx-auto grid min-h-[85vh] max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-2"
      >
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#8a7966]">
            Welcome to my portfolio
          </p>
          <h1 className="mb-6 text-5xl font-bold leading-tight">
            Hello, I&apos;m Chinguun
          </h1>
          <p className="mb-8 max-w-xl text-lg leading-8 text-[#4f4a45]">
            I am a Software Engineering student who hopes to become a teacher in the
            future. I always had a dream of helping others understand ideas clearly, learn with
            confidence, and grow step by step.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#about"
              className="rounded-full bg-[#2f5d62] px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
            >
              Learn More About Me
            </a>
            <a
              href="#goal"
              className="rounded-full border border-[#b9aea2] px-6 py-3 text-sm font-semibold text-[#3b3632] hover:bg-white"
            >
              My Future Goal
            </a>
          </div>
        </div>

        <div className="flex justify-center">
          {data?.profileImageUrl && (
            <div className="rounded-[2rem] border border-[#ddd4ca] bg-white p-4 shadow-lg">
              <img
                src={data.profileImageUrl}
                alt="Profile"
                className="h-[430px] w-[320px] rounded-[1.5rem] object-cover"
              />
            </div>
          )}
        </div>
      </section>

      {/* Values quick cards */}
      <section className="border-y border-[#e0d8ce] bg-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 py-10 md:grid-cols-3">
          <div className="rounded-2xl bg-[#f8f5f1] p-6 shadow-sm">
            <h3 className="mb-2 text-xl font-bold">1st Secondary School</h3>
            <p className="leading-7 text-[#5c5550]">
              I graduated from First Secondary School with a specialization in Mathematics and was recognized as an honor student.
            </p>
          </div>

          <div className="rounded-2xl bg-[#f8f5f1] p-6 shadow-sm">
            <h3 className="mb-2 text-xl font-bold">Mongolia International University</h3>
            <p className="leading-7 text-[#5c5550]">
              I am currently a junior pursuing a degree in Software Engineering at MIU.
            </p>
          </div>

          <div className="rounded-2xl bg-[#f8f5f1] p-6 shadow-sm">
            <h3 className="mb-2 text-xl font-bold">Language</h3>
            <p className="leading-7 text-[#5c5550]">
              I am proficient in English and Japanese. 
            </p>
          </div>
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2"
      >
        <div>
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-[#8a7966]">
            About Me
          </p>
          <h2 className="mb-6 text-4xl font-bold">
            {data?.aboutTitle || 'About Me'}
          </h2>
          <p className="mb-5 leading-8 text-[#4f4a45]">
            {data?.aboutText}
          </p>
          <p className="leading-8 text-[#4f4a45]">
            My background in technology helps me think logically and solve
            problems, while my interest in teaching allows me to guide others
            with patience and clarity.
          </p>
        </div>

        <div className="rounded-[2rem] bg-[#efe7dd] p-8 shadow-sm">
          <h3 className="mb-4 text-2xl font-bold">Personal Introduction</h3>
          <p className="leading-8 text-[#4f4a45]">
            I enjoy learning and sharing knowledge with others. I hope to become
            a teacher who inspires students and creates a positive learning
            environment. Most importantly I put my faith strongly in Christ, which my shapes my value with serving others in humility.
          </p>
        </div>
      </section>

      {/* Values */}
      <section id="values" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="mb-10 text-4xl font-bold">
          What kind of teacher I want to be
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <h3 className="mb-3 text-xl font-bold">Supportive</h3>
            <p>I want students to feel supported and motivated.</p>
          </div>

          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <h3 className="mb-3 text-xl font-bold">Prepared</h3>
            <p>I believe teachers should be organized and responsible.</p>
          </div>

          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <h3 className="mb-3 text-xl font-bold">Inspiring</h3>
            <p>I want to inspire curiosity and confidence in students.</p>
          </div>
        </div>
      </section>

      {/* Goal */}
      <section id="goal" className="bg-[#2f5d62] text-white">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center">
          <h2 className="mb-6 text-4xl font-bold">
            My goal is to become a loving "Husband" to my wife, caring "Father" to my children and a faithful "Servant" of God.
          </h2>
          <p className="text-lg leading-8">
            I want to use my Computer Science knowledge to help students learn
            clearly, think critically, and grow confidently.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-5xl px-6 py-20 text-center">
        <h2 className="mb-6 text-4xl font-bold">Contact Me</h2>

        <div className="flex flex-col gap-4 text-lg">
          <p>
            Email:{" "}
            <a
              href="mailto:chinguun273@gmail.com"
              className="text-[#2f5d62] font-semibold"
            >
              chinguun273@gmail.com
            </a>
          </p>

          <p>
            Phone:{" "}
            <span className="font-semibold text-[#2f5d62]">
              +97694053060
            </span>
          </p>

          <p>
            Social:{" "}
            <span className="font-semibold text-[#2f5d62]">
              Chinguun Chinzorig 
            </span>
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white text-center py-6">
        © 2026 {data?.siteTitle}
      </footer>
    </main>
  )
}