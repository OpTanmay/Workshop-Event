import { useCallback, useEffect, useMemo, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, CheckCircle2, ChevronDown, CircleHelp, Compass, LoaderCircle, Search, Ticket, Users, X } from 'lucide-react'
import { getEvent, getEvents, getRegistrations, registerForEvent, STUDENT_ID } from './api'

const art = ['art-violet', 'art-orange', 'art-blue', 'art-lime', 'art-pink', 'art-slate']
const images = [
  'photo-1516321318423-f06f85e504b3', 'photo-1485827404703-89b55fcc595e',
  'photo-1519389950473-47ba0277781c', 'photo-1518770660439-4636190af475',
  'photo-1531482615713-2afd69097998', 'photo-1523726491678-bf852e717f6a',
]
const imageUrl = (i) => `https://images.unsplash.com/${images[i % images.length]}?auto=format&fit=crop&w=960&q=82`

function App() {
  const [events, setEvents] = useState([])
  const [registrations, setRegistrations] = useState([])
  const [query, setQuery] = useState('')
  const [activeTab, setActiveTab] = useState('explore')
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [toast, setToast] = useState('')
  const [working, setWorking] = useState(false)
  const [category, setCategory] = useState('All events')

  const refresh = useCallback(async () => {
    setLoading(true); setError('')
    try {
      const [eventData, registrationData] = await Promise.all([getEvents(), getRegistrations()])
      setEvents(eventData || []); setRegistrations(registrationData || [])
    } catch (e) { setError(e.message) }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { refresh() }, [refresh])

  const registeredIds = useMemo(() => new Set(registrations.map((r) => r.events?.id)), [registrations])
  const filtered = useMemo(() => events.filter((event) =>
    event.title.toLowerCase().includes(query.toLowerCase()) &&
    (category === 'All events' || (category === 'Open' && event.status === 'open') || (category === 'Closed' && event.status === 'closed')),
  ), [events, query, category])

  async function openEvent(event) {
    setSelected({ ...event, loading: true }); setError('')
    try { setSelected(await getEvent(event.id)) }
    catch (e) { setSelected({ ...event, detailError: e.message }) }
  }

  async function register() {
    if (!selected) return
    setWorking(true)
    try {
      await registerForEvent(selected.id)
      setToast('You’re registered! See you there.')
      const [nextDetail, nextRegistrations] = await Promise.all([getEvent(selected.id), getRegistrations()])
      setSelected(nextDetail); setRegistrations(nextRegistrations || [])
      window.setTimeout(() => setToast(''), 3600)
    } catch (e) { setToast(e.message); window.setTimeout(() => setToast(''), 3600) }
    finally { setWorking(false) }
  }

  async function searchEvents(value) {
    setQuery(value)
    try { setEvents(await getEvents(value)) } catch (e) { setError(e.message) }
  }

  const myEvents = registrations.map((registration) => ({ ...registration.events, registrationId: registration.id, createdAt: registration.created_at }))

  return <div className="app-shell">
    <header className="topbar">
      <nav className="nav-wrap" aria-label="Primary navigation">
        <button className="brand" onClick={() => { setActiveTab('explore'); setSelected(null) }} aria-label="CampusConnect home">
          <span className="brand-icon"><Compass size={21} strokeWidth={2.3} /></span><span>CampusConnect</span>
        </button>
        <div className="nav-links">
          <button className={activeTab === 'explore' ? 'nav-link active' : 'nav-link'} onClick={() => { setActiveTab('explore'); setSelected(null) }}>Explore Events</button>
          <button className={activeTab === 'registrations' ? 'nav-link active' : 'nav-link'} onClick={() => { setActiveTab('registrations'); setSelected(null) }}>My Registrations <span className="nav-count">{myEvents.length}</span></button>
        </div>
        <div className="account"><span className="avatar">S</span><span>student1@campus.edu</span><ChevronDown size={14} /></div>
      </nav>
    </header>

    <main>
      {activeTab === 'explore' ? <>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> YOUR CAMPUS, MORE CONNECTED</div>
            <h1>Find your next<br /><span>campus experience.</span></h1>
            <p>Meet curious minds, try something new, and make this semester yours.</p>
            <button className="hero-link" onClick={() => document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' })}>Explore what’s happening <ArrowDown size={16} /></button>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="hero-orb orb-a" /><div className="hero-orb orb-b" />
            <div className="hero-note note-top"><span className="note-star">✳</span><span>GOOD THINGS<br />HAPPEN TOGETHER</span></div>
            <div className="hero-note note-bottom"><span className="mini-avatars"><i>✳</i><i>+</i><i>↗</i></span><span><b>MAKE ROOM</b><br />for something new</span></div>
            <span className="scribble">✦</span><span className="scribble s2">✳</span>
          </div>
        </section>

        <section className="events-section" id="events">
          <div className="section-heading">
            <div><div className="eyebrow muted">THE CAMPUS CALENDAR</div><h2>Find your people.</h2><p>Little plans make the best stories.</p></div>
            <button className="all-events-link" onClick={() => setCategory('All events')}>See all events <ArrowRight size={16} /></button>
          </div>
          <div className="filter-row">
            <label className="search-box"><Search size={18} /><input value={query} onChange={(e) => searchEvents(e.target.value)} placeholder="Search events, topics, or places..." aria-label="Search events" /><kbd>⌘ K</kbd></label>
            <div className="filters" aria-label="Filter events by registration status">{['All events', 'Open', 'Closed'].map((item) => <button key={item} onClick={() => setCategory(item)} className={category === item ? 'filter-chip selected' : 'filter-chip'}>{item === 'Open' ? 'Registration open' : item === 'Closed' ? 'Closed' : item}</button>)}</div>
          </div>

          {error && !selected && <div className="state-card error-state"><CircleHelp size={22} /><div><b>Couldn’t connect to CampusConnect</b><p>{error}. Make sure the backend is running, then try again.</p></div><button className="button secondary small" onClick={refresh}>Try again</button></div>}
          {loading && <div className="loading"><LoaderCircle className="spin" size={22} /> Loading campus events…</div>}
          {!loading && !error && filtered.length === 0 && <div className="empty-state"><span className="empty-emoji">✳</span><h3>No events found</h3><p>Try a different search, or check back soon.</p></div>}
          {!loading && filtered.length > 0 && <div className="event-grid">
            {filtered.map((event, i) => <article className="event-card" key={event.id}>
              <button className={`card-image ${art[i % art.length]}`} style={{ backgroundImage: `linear-gradient(180deg, transparent 48%, rgba(16, 19, 34, .23)), url(${imageUrl(i)})` }} onClick={() => openEvent(event)} aria-label={`View ${event.title}`}>
                <span className="card-tag">CAMPUS EVENT</span><span className="card-arrow"><ArrowUpRight size={18} /></span>
                <span className="image-index">0{i + 1} <span /> CAMPUSCONNECT</span>
              </button>
              <div className="card-content"><div className="card-meta"><span><Users size={14} /> CAPACITY {event.capacity}</span><span className={event.status === 'open' ? 'status-open' : 'status-closed'}><i />{event.status === 'open' ? 'Registration open' : 'Closed'}</span></div>
                <button className="event-title" onClick={() => openEvent(event)}>{event.title}</button>
                <div className="card-bottom"><span className="capacity"><Users size={15} /> Up to {event.capacity} spots</span><button className="text-action" onClick={() => openEvent(event)}>View details <ArrowRight size={14} /></button></div>
              </div>
            </article>)}
          </div>}
          <div className="section-footer"><span>MADE FOR THE MOMENTS BETWEEN CLASSES</span><span>MORE TO COME <span className="footer-mark">✳</span></span></div>
        </section>
      </> : <section className="registrations-page">
        <div className="back-link"><button onClick={() => setActiveTab('explore')}><ArrowLeft size={16} /> Back to Explore</button></div>
        <div className="registration-header"><span className="eyebrow muted">YOUR CAMPUS PLANS</span><h1>My registrations<span>.</span></h1><p>Everything you’ve signed up for, all in one place.</p></div>
        {loading ? <div className="loading"><LoaderCircle className="spin" size={22} /> Loading your registrations…</div> : error ? <div className="state-card error-state"><CircleHelp size={22} /><div><b>Couldn’t load your registrations</b><p>{error}</p></div><button className="button secondary small" onClick={refresh}>Try again</button></div> : myEvents.length === 0 ? <div className="empty-state"><span className="empty-emoji">✳</span><h3>Your next story starts here.</h3><p>You haven’t registered for anything yet. There’s a whole campus waiting.</p><button className="button primary" onClick={() => setActiveTab('explore')}>Explore events <ArrowRight size={16} /></button></div> : <div className="my-event-list">{myEvents.map((event, i) => <button className="my-event" key={event.registrationId} onClick={() => openEvent(event)}><span className={`my-event-image ${art[i % art.length]}`} style={{ backgroundImage: `url(${imageUrl(i)})` }} /><span className="my-event-copy"><span className="card-meta"><span>REGISTERED</span></span><b>{event.title}</b><small><Ticket size={14} /> Registration confirmed</small></span><span className="registered-badge"><CheckCircle2 size={15} /> Registered</span><ArrowRight size={17} className="my-event-arrow" /></button>)}</div>}
        <div className="privacy-note">SIGNED IN AS <b>student1@campus.edu</b><span>STUDENT ID · {STUDENT_ID.slice(0, 8)}…</span></div>
      </section>}
    </main>

    <footer className="site-footer"><div className="footer-inner"><div className="brand footer-brand"><span className="brand-icon"><Compass size={18} /></span><span>CampusConnect</span></div><span>Made for the curious. Built for campus.</span><span>© 2025 CampusConnect</span></div></footer>

    {selected && <div className="modal-backdrop" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && setSelected(null)}><section className="event-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <button className="modal-close" onClick={() => setSelected(null)} aria-label="Close details"><X size={19} /></button>
      <div className={`modal-art ${art[Math.max(0, events.findIndex((e) => e.id === selected.id)) % art.length]}`} style={{ backgroundImage: `linear-gradient(180deg, transparent, rgba(16,19,34,.16)), url(${imageUrl(Math.max(0, events.findIndex((e) => e.id === selected.id)) )})` }}><span className="card-tag">CAMPUS EVENT</span></div>
      <div className="modal-content"><div className="eyebrow muted">A CAMPUSCONNECT GATHERING</div><h2 id="modal-title">{selected.title}</h2>
        <p className="modal-intro">A chance to learn something new, connect with your campus community, and make a little time for what interests you.</p>
        <div className="modal-facts"><div><Users size={17} /><span><b>{selected.seats_left ?? selected.capacity}</b><small>spots available</small></span></div><div><CheckCircle2 size={17} /><span><b>{selected.status === 'open' ? 'Open' : 'Closed'}</b><small>registration status</small></span></div></div>
        {selected.detailError && <p className="inline-error">{selected.detailError}</p>}
        <button className={`button ${registeredIds.has(selected.id) ? 'registered-button' : 'primary'} register-button`} disabled={working || selected.status !== 'open' || registeredIds.has(selected.id) || selected.seats_left === 0} onClick={register}>
          {working ? <LoaderCircle size={17} className="spin" /> : registeredIds.has(selected.id) ? <Check size={17} /> : <Ticket size={17} />}
          {working ? 'Registering…' : registeredIds.has(selected.id) ? 'You’re registered' : selected.status !== 'open' ? 'Registration closed' : selected.seats_left === 0 ? 'Event is full' : 'Register for this event'}
        </button>
        <p className="modal-footnote">Registration is tied to your student account.</p>
      </div>
    </section></div>}
    {toast && <div className="toast" role="status"><CheckCircle2 size={17} /> {toast}</div>}
  </div>
}

export default App
