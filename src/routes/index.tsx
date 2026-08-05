import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { ArrowRight, Check, ChevronDown, Clock3, Droplets, Leaf, Menu, Phone, Sparkles, Star, X } from 'lucide-react'

const heroImage = 'https://images.unsplash.com/photo-1758523670739-0d26a3ee976d?auto=format&fit=crop&w=1800&q=85'
const cleaningImage = 'https://images.unsplash.com/photo-1758272421751-963195322eaa?auto=format&fit=crop&w=1200&q=85'

const serviceGroups = [
  { icon: '⌂', title: 'Residential Cleaning', text: 'A healthier, more comfortable home—maintained on your schedule.', items: ['Standard & deep cleaning', 'Move-in / move-out', 'Apartment & vacation rentals'] },
  { icon: '▦', title: 'Commercial Cleaning', text: 'Dependable care that helps your business look and feel its best.', items: ['Offices & retail', 'Medical offices & clinics', 'Restaurants & warehouses'] },
  { icon: '✦', title: 'Specialty Services', text: 'Detailed restoration and maintenance for the moments that need more.', items: ['Carpet cleaning', 'Post-construction cleaning', 'Interior painting & minor repairs'] },
]

const values = ['Integrity', 'Professionalism', 'Excellence', 'Respect', 'Reliability', 'Customer Satisfaction', 'Innovation', 'Environmental Responsibility', 'Continuous Improvement', 'Community Impact']

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Kenny G Aroma Satisfaction & Shine | Madison Cleaning Services' },
      { name: 'description', content: 'Professional residential, commercial, healthcare, and property maintenance services in Madison, Wisconsin.' },
    ],
  }),
  component: CleaningHome,
})

function CleaningHome() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeService, setActiveService] = useState(0)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goTo = (id: string) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main className="overflow-hidden bg-background text-foreground">
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'border-b border-border/70 bg-background/90 shadow-sm backdrop-blur-xl' : 'bg-transparent'}`}>
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <button onClick={() => goTo('top')} className="flex items-center gap-3 text-left" aria-label="Kenny G Aroma home">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground shadow-md"><Sparkles className="h-5 w-5" /></span>
            <span><span className="block font-serif text-lg font-semibold leading-none tracking-tight">Kenny G</span><span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">Aroma · Satisfaction · Shine</span></span>
          </button>
          <nav className="hidden items-center gap-8 text-sm font-medium lg:flex">
            {['Services', 'About', 'Values', 'Contact'].map((item) => <button key={item} onClick={() => goTo(item.toLowerCase())} className="transition-colors hover:text-primary">{item}</button>)}
            <button onClick={() => goTo('contact')} className="rounded-full bg-primary px-5 py-3 text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5">Request a quote <ArrowRight className="ml-2 inline h-4 w-4" /></button>
          </nav>
          <button className="rounded-full p-2 lg:hidden" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
        </div>
        {menuOpen && <div className="border-t border-border bg-background px-5 py-5 lg:hidden"><div className="flex flex-col gap-4 text-sm font-medium">{['Services', 'About', 'Values', 'Contact'].map((item) => <button key={item} onClick={() => goTo(item.toLowerCase())} className="text-left">{item}</button>)}<button onClick={() => goTo('contact')} className="rounded-full bg-primary px-5 py-3 text-primary-foreground">Request a quote <ArrowRight className="ml-2 inline h-4 w-4" /></button></div></div>}
      </header>

      <section id="top" className="relative flex min-h-[760px] items-end bg-primary pb-16 pt-36 text-primary-foreground lg:min-h-[840px] lg:pb-24">
        <img src={heroImage} alt="Professional cleaner caring for a bright home" className="absolute inset-0 h-full w-full object-cover opacity-55 mix-blend-luminosity" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,oklch(0.15_0.07_183_/_0.92)_0%,oklch(0.18_0.06_183_/_0.65)_42%,oklch(0.18_0.06_183_/_0.16)_100%)]" />
        <div className="relative mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-12">
          <div className="max-w-3xl animate-fade-in">
            <p className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-accent"><span className="h-px w-10 bg-accent" /> Madison, Wisconsin & surrounding communities</p>
            <h1 className="max-w-3xl font-serif text-5xl leading-[0.98] tracking-[-0.04em] sm:text-7xl lg:text-[clamp(4.5rem,8vw,7.8rem)]">Excellence that goes <em className="text-accent">beyond</em> cleaning.</h1>
            <p className="mt-8 max-w-xl text-base leading-7 text-primary-foreground/80 sm:text-lg">Professional residential and commercial cleaning that creates healthier environments, improves well-being, and gives you peace of mind.</p>
            <div className="mt-9 flex flex-wrap gap-3"><button onClick={() => goTo('contact')} className="rounded-full bg-accent px-6 py-3.5 font-semibold text-accent-foreground transition-transform hover:-translate-y-1">Get a free quote <ArrowRight className="ml-2 inline h-4 w-4" /></button><button onClick={() => goTo('services')} className="rounded-full border border-primary-foreground/35 px-6 py-3.5 font-semibold transition-colors hover:bg-primary-foreground/10">Explore services</button></div>
          </div>
          <div className="hidden items-end justify-end lg:flex"><div className="w-64 border-l border-primary-foreground/30 pl-6"><p className="font-serif text-3xl italic">“Excellence reflected in every detail.”</p><p className="mt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-primary-foreground/60">— Kenny González, Owner</p></div></div>
        </div>
        <div className="absolute bottom-0 left-1/2 hidden -translate-x-1/2 translate-y-1/2 rounded-full border border-primary-foreground/20 bg-primary p-3 lg:block"><ChevronDown className="h-5 w-5 animate-bounce" /></div>
      </section>

      <section id="about" className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:px-12 lg:py-32">
        <div className="relative"><div className="absolute -left-5 -top-5 h-28 w-28 rounded-full border border-accent/60" /><img src={cleaningImage} alt="Cleaner carefully dusting a home interior" className="relative aspect-[4/5] w-full max-w-md rounded-[2rem] object-cover shadow-lg" /><div className="absolute -bottom-6 -right-2 rounded-2xl bg-accent px-5 py-4 text-accent-foreground shadow-md sm:right-4"><p className="font-mono text-[10px] uppercase tracking-[0.16em]">Serving with care</p><p className="mt-1 font-serif text-xl">Since day one.</p></div></div>
        <div className="max-w-2xl"><p className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-primary">A clean space changes everything</p><h2 className="font-serif text-4xl leading-tight tracking-tight sm:text-6xl">Not simply clean.<br /><em className="text-primary">Remarkably cared for.</em></h2><p className="mt-7 text-lg leading-8 text-muted-foreground">Kenny G Aroma Satisfaction & Shine was founded with one purpose: to deliver exceptional cleaning and maintenance services while building long-term relationships based on trust, quality, and reliability.</p><p className="mt-5 leading-7 text-muted-foreground">Every client has unique needs. We customize every service plan to create environments where families feel comfortable, employees perform better, customers feel welcomed, and businesses present their best image.</p><div className="mt-9 grid gap-5 border-t border-border pt-6 sm:grid-cols-2"><div><p className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary">Our mission</p><p className="mt-2 text-sm leading-6">Clean, healthy, safe, and welcoming environments—delivered with integrity.</p></div><div><p className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary">Our vision</p><p className="mt-2 text-sm leading-6">To be one of Wisconsin’s most trusted cleaning and maintenance companies.</p></div></div></div>
      </section>

      <section id="services" className="bg-secondary/55 px-5 py-24 sm:px-8 lg:px-12 lg:py-32"><div className="mx-auto max-w-7xl"><div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><div><p className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-primary">What we do</p><h2 className="max-w-xl font-serif text-4xl leading-tight tracking-tight sm:text-6xl">Care that meets<br /><em className="text-primary">your world.</em></h2></div><p className="max-w-sm text-sm leading-6 text-muted-foreground">From a small apartment to a large commercial facility, every service receives the same level of excellence.</p></div><div className="mt-14 grid gap-4 lg:grid-cols-3">{serviceGroups.map((service, index) => <button key={service.title} onClick={() => setActiveService(index)} className={`group rounded-[1.6rem] border p-6 text-left transition-all duration-300 sm:p-8 ${activeService === index ? 'border-primary bg-primary text-primary-foreground shadow-lg lg:-translate-y-3' : 'border-border bg-background hover:-translate-y-1 hover:shadow-md'}`}><span className={`grid h-12 w-12 place-items-center rounded-full text-2xl ${activeService === index ? 'bg-accent text-accent-foreground' : 'bg-secondary text-primary'}`}>{service.icon}</span><h3 className="mt-8 font-serif text-2xl">{service.title}</h3><p className={`mt-3 text-sm leading-6 ${activeService === index ? 'text-primary-foreground/75' : 'text-muted-foreground'}`}>{service.text}</p><ul className="mt-7 space-y-3 border-t border-current/20 pt-5 text-sm">{service.items.map(item => <li key={item}><Check className="mr-2 inline h-4 w-4 text-accent" />{item}</li>)}</ul><span className="mt-8 block font-mono text-[10px] uppercase tracking-[0.16em] opacity-70">View service details <ArrowRight className="ml-1 inline h-3 w-3 transition-transform group-hover:translate-x-1" /></span></button>)}</div><div className="mt-6 flex flex-wrap gap-2 text-xs text-muted-foreground">{['Healthcare & senior living', 'Deep cleaning', 'Carpet care', 'Property maintenance'].map(item => <span key={item} className="rounded-full border border-border bg-background px-4 py-2">{item}</span>)}</div></div></section>

      <section id="values" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32"><div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]"><div><p className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-primary">The Kenny G standard</p><h2 className="font-serif text-4xl leading-tight sm:text-6xl">The details are<br /><em className="text-primary">the difference.</em></h2><p className="mt-7 max-w-md leading-7 text-muted-foreground">Our success is measured by the trust our clients place in us. That means honesty, consistency, professionalism, and exceptional results—every time.</p></div><div className="grid grid-cols-2 gap-x-5 gap-y-0 border-t border-border sm:grid-cols-3">{values.map((value, index) => <div key={value} className="border-b border-border py-5"><span className="font-mono text-[10px] text-accent">0{index + 1}</span><p className="mt-2 text-sm font-medium">{value}</p></div>)}</div></div></section>

      <section className="bg-primary px-5 py-20 text-primary-foreground sm:px-8 lg:px-12"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 sm:flex-row sm:items-center"><div className="flex items-start gap-5"><div className="mt-1 rounded-full bg-accent p-3 text-accent-foreground"><Leaf className="h-5 w-5" /></div><div><p className="font-serif text-3xl">Clean spaces. Stronger communities.</p><p className="mt-2 max-w-xl text-sm leading-6 text-primary-foreground/70">As we grow, we are committed to creating opportunities, rewarding excellence, and supporting families and communities in need.</p></div></div><button onClick={() => goTo('contact')} className="shrink-0 rounded-full border border-primary-foreground/30 px-6 py-3 text-sm font-semibold transition-colors hover:bg-primary-foreground/10">Work with us <ArrowRight className="ml-2 inline h-4 w-4" /></button></div></section>

      <section id="contact" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32"><div className="grid gap-12 lg:grid-cols-[1fr_0.75fr] lg:items-end"><div><p className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-primary">Let’s make a difference</p><h2 className="max-w-2xl font-serif text-5xl leading-[1.02] tracking-tight sm:text-7xl">Ready for a space that <em className="text-primary">shines?</em></h2><p className="mt-7 max-w-lg text-lg leading-8 text-muted-foreground">Tell us what you need. Kenny G will build a service plan around your space, your schedule, and your standards.</p><button onClick={() => window.location.href = 'mailto:kennyg078965@gmail.com?subject=Cleaning service quote'} className="mt-9 rounded-full bg-primary px-7 py-4 font-semibold text-primary-foreground shadow-md transition-transform hover:-translate-y-1">Request your quote <ArrowRight className="ml-2 inline h-4 w-4" /></button></div><div className="rounded-[1.6rem] border border-border bg-secondary/50 p-7 sm:p-9"><p className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">Contact Kenny G</p><div className="mt-7 space-y-5"><a href="tel:+16082790531" className="flex items-center gap-4 text-lg font-medium hover:text-primary"><span className="rounded-full bg-background p-3"><Phone className="h-5 w-5 text-primary" /></span>(608) 279-0531</a><a href="mailto:kennyg078965@gmail.com" className="flex items-center gap-4 text-sm font-medium hover:text-primary"><span className="rounded-full bg-background p-3"><Droplets className="h-5 w-5 text-primary" /></span>kennyg078965@gmail.com</a><div className="flex items-center gap-4 text-sm text-muted-foreground"><span className="rounded-full bg-background p-3"><Clock3 className="h-5 w-5 text-primary" /></span>Madison & surrounding communities</div></div><div className="mt-7 flex items-center gap-1 border-t border-border pt-6 text-accent"><Star className="h-4 w-4 fill-current" /><Star className="h-4 w-4 fill-current" /><Star className="h-4 w-4 fill-current" /><Star className="h-4 w-4 fill-current" /><Star className="h-4 w-4 fill-current" /><span className="ml-2 text-xs text-muted-foreground">Professional service, every visit</span></div></div></div></section>

      <footer className="border-t border-border px-5 py-8 sm:px-8 lg:px-12"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-xs text-muted-foreground sm:flex-row sm:items-center"><p>© {new Date().getFullYear()} Kenny G Aroma Satisfaction & Shine</p><p className="font-serif text-base italic text-foreground">Excellence reflected in every detail.</p><p>Owner: Kenny González</p></div></footer>
    </main>
  )
}
