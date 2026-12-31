import { useMemo, useState } from "react";

const doctors = [
  { id: 1, name: "Dr. Ananya Raman", specialty: "Cardiology", experience: "12 years experience", availability: "Today · 10:30 AM – 1:00 PM", initials: "AR", color: "lavender", fee: "₹600" },
  { id: 2, name: "Dr. Karthik Subramanian", specialty: "Dermatology", experience: "9 years experience", availability: "Today · 2:00 PM – 5:00 PM", initials: "KS", color: "mint", fee: "₹500" },
  { id: 3, name: "Dr. Meera Krishnan", specialty: "Paediatrics", experience: "15 years experience", availability: "Tomorrow · 9:00 AM – 12:00 PM", initials: "MK", color: "peach", fee: "₹550" }
];

function App() {
  const [query, setQuery] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [patientName, setPatientName] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [notice, setNotice] = useState("");

  const visibleDoctors = useMemo(() => doctors.filter((doctor) =>
    `${doctor.name} ${doctor.specialty}`.toLowerCase().includes(query.toLowerCase())
  ), [query]);

  function submitDemoRequest(event) {
    event.preventDefault();
    if (!selectedDoctor || !patientName.trim() || !appointmentDate) return;
    setNotice(`Demo request prepared for ${patientName} with ${selectedDoctor.name} on ${appointmentDate}. Booking storage will be connected in a later development step.`);
    setSelectedDoctor(null);
    setPatientName("");
    setAppointmentDate("");
  }

  return (
    <div className="page-shell">
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark">+</span><span>care<span className="brand-muted">point</span></span></a>
        <nav aria-label="Main navigation">
          <a className="nav-active" href="#doctors">Find a doctor</a>
          <a href="#how-it-works">How it works</a>
        </nav>
        <a className="header-button" href="#doctors">Book an appointment <span>↗</span></a>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span /> YOUR HEALTH, MADE SIMPLER</div>
            <h1>Good care starts<br />with the <em>right doctor.</em></h1>
            <p>Discover doctor profiles, explore specialties, and prepare an appointment request through a simple, welcoming interface.</p>
            <a className="primary-button" href="#doctors">Explore doctors <b>→</b></a>
            <div className="hero-footnote">✓ &nbsp;Simple booking · Clear information · Less waiting</div>
          </div>
          <div className="hero-visual" aria-label="Abstract healthcare illustration">
            <div className="orb orb-a"></div><div className="orb orb-b"></div>
            <div className="plus-mark">+</div>
            <div className="doctor-art">
              <div className="hair"></div><div className="face"><i></i><i></i><b></b></div>
              <div className="neck"></div><div className="coat"><span className="stethoscope"></span><span className="pocket"></span></div>
            </div>
            <div className="float-note note-one"><span className="check">✓</span><span><b>Care made easy</b><small>One step at a time</small></span></div>
            <div className="float-note note-two"><span className="calendar">▦</span><span><b>Appointment</b><small>Find a time that works</small></span></div>
          </div>
        </section>

        <section className="search-panel" id="doctors">
          <div className="search-title"><span className="search-icon">⌕</span><span><b>Find your doctor</b><small>Search by name or specialty</small></span></div>
          <label className="search-input"><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try “Cardiology” or a doctor's name" aria-label="Search doctors" /></label>
          <span className="count">{visibleDoctors.length} profiles</span>
        </section>

        <section className="doctor-section">
          <div className="section-heading">
            <div><div className="eyebrow">MEET OUR SPECIALISTS</div><h2>Find care that feels right.</h2></div>
            <span className="muted-caption">Sample profiles for the interface preview</span>
          </div>
          <div className="doctor-grid">
            {visibleDoctors.map((doctor) => (
              <article className="doctor-card" key={doctor.id}>
                <div className={`avatar ${doctor.color}`}>{doctor.initials}</div>
                <div className="specialty">{doctor.specialty}</div>
                <h3>{doctor.name}</h3>
                <p className="experience">{doctor.experience}</p>
                <div className="doctor-meta"><span>◷ &nbsp;{doctor.availability}</span><b>{doctor.fee}</b></div>
                <button className="book-button" onClick={() => { setSelectedDoctor(doctor); setNotice(""); }}>Request appointment <span>→</span></button>
              </article>
            ))}
            {visibleDoctors.length === 0 && <div className="empty-state">No sample doctors match your search. Try another name or specialty.</div>}
          </div>
        </section>

        <section className="how-section" id="how-it-works">
          <div className="eyebrow">A SIMPLE PROCESS</div>
          <h2>Care, without the complicated steps.</h2>
          <div className="steps">
            <div><span>01</span><b>Explore</b><p>Browse doctor profiles and specialties.</p></div>
            <div><span>02</span><b>Choose</b><p>Select a doctor and preferred date.</p></div>
            <div><span>03</span><b>Request</b><p>Prepare an appointment request.</p></div>
          </div>
        </section>
      </main>

      <footer><a className="brand footer-brand" href="#"><span className="brand-mark">+</span><span>care<span className="brand-muted">point</span></span></a><span>Student project · Initial interface preview</span><span>Jeshvar V</span></footer>

      {selectedDoctor && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedDoctor(null); }}>
        <form className="booking-modal" onSubmit={submitDemoRequest}>
          <button type="button" className="close-button" onClick={() => setSelectedDoctor(null)} aria-label="Close">×</button>
          <div className="eyebrow">APPOINTMENT REQUEST</div><h2>Request a visit</h2>
          <p className="modal-doctor">{selectedDoctor.name} · {selectedDoctor.specialty}</p>
          <label>Your name<input required value={patientName} onChange={(event) => setPatientName(event.target.value)} placeholder="Enter your name" /></label>
          <label>Preferred date<input required type="date" min={new Date().toISOString().slice(0, 10)} value={appointmentDate} onChange={(event) => setAppointmentDate(event.target.value)} /></label>
          <button className="primary-button submit-button" type="submit">Continue <b>→</b></button>
          <small className="disclaimer">Preview only. This form does not save or transmit personal information.</small>
        </form>
      </div>}

      {notice && <div className="toast" role="status"><span>✓</span>{notice}<button onClick={() => setNotice("")} aria-label="Dismiss">×</button></div>}
    </div>
  );
}

export default App;
