import React from 'react'

export default function PortfolioSections() {
  return (
<div id="portfolio-content">
  <section className="projects-section" id="projects" aria-labelledby="projects-title">
    <div className="page">
      <div className="section-heading"><div className="eyebrow">Public repositories</div><h2 id="projects-title">Projects</h2><p>Project scope, technical implementation, and source code.</p></div>
      <article className="project-card" aria-labelledby="falcon-title">
        <div className="project-aside"><span className="project-index">Featured project · 01</span><div className="project-orbit"><span>⌁</span></div><span className="project-language">Python · FastAPI · Forensics</span></div>
        <div className="project-content"><div className="eyebrow">Data recovery · digital forensics</div><h3 id="falcon-title">FalconDataRescue</h3><p className="project-tagline">Recovery tools for damaged files, disk images, and deleted NTFS records.</p><p className="project-description">The application reconstructs recoverable data and validates outputs before reporting a repair as complete. Results include confidence and outcome details while preserving source evidence.</p><h4>Capabilities</h4><div className="project-readme"><ul><li>Scan damaged files and folders, carve files from disk images, and inspect deleted NTFS records on Windows drives.</li><li>Review extracted text, file fragments, integrity details, and hexadecimal data in the browser workspace.</li><li>Run recovery from the command line or FastAPI backend, including asynchronous jobs.</li><li>Optional AI or ML classification supplements heuristic analysis when a model service is configured.</li><li>Includes synthetic NTFS tests and controlled damaged-file samples.</li></ul></div><div className="project-meta"><span>Python · FastAPI</span><span>Vanilla JS interface</span><span>MIT License</span></div><div className="project-links"><a className="button primary" href="https://github.com/bhavishbn/falconDataRescue" target="_blank" rel="noreferrer">Repository ↗</a><a className="button" href="https://github.com/bhavishbn/falconDataRescue#readme" target="_blank" rel="noreferrer">README</a></div></div>
      </article>
      <article className="project-card secondary" aria-labelledby="mediq-title">
        <div className="project-aside"><span className="project-index">Project · 02</span><div className="project-orbit"><span>+</span></div><span className="project-language">HTML · CSS · JavaScript · Supabase</span></div>
        <div className="project-content"><div className="eyebrow">Healthcare · live queue updates</div><h3 id="mediq-title">MediQ — Smart Hospital Ecosystem</h3><p className="project-description">MediQ uses digital appointment tokens to manage hospital queues. Patients can select a hospital and doctor, take a token, and track their position. Doctor dashboards support calling, skipping, and completing patients; administrators can add clinicians and update facility details.</p><div className="project-readme"><strong>System design:</strong> Supabase stores hospital, profile, and token data. Realtime updates synchronize the queue, while role-based access rules define patient, doctor, and administrator permissions. The README also documents turn notifications by SMS and email, cancellations, doctor history, hospital join codes, and a WhatsApp proxy function.<br /><br /><strong>Technology:</strong> semantic HTML, CSS, and vanilla JavaScript; Supabase Auth, PostgreSQL, and Realtime. AI wait-time prediction, QR check-in, analytics, and payments are listed as roadmap items.</div><div className="project-meta"><span>Supabase · PostgreSQL</span><span>Realtime queue</span><span>MIT License</span></div><div className="project-links"><a className="button primary" href="https://github.com/bhavishbn/health-care-token-system" target="_blank" rel="noreferrer">Repository ↗</a><a className="button" href="https://mediqtoken.netlify.app/" target="_blank" rel="noreferrer">Live site ↗</a></div></div>
      </article>
      <article className="project-card secondary" aria-labelledby="evmn-title">
        <div className="project-aside"><span className="project-index">Project · 03</span><div className="project-orbit"><span>⌁</span></div><span className="project-language">Flutter · Dart · Kotlin · BLE</span></div>
        <div className="project-content"><div className="eyebrow">Connected vehicles · offline operation</div><h3 id="evmn-title">Emergency Vehicle Mesh Network</h3><p className="project-description">EVMN is a Flutter prototype that broadcasts emergency-awareness alerts between nearby devices using Bluetooth Low Energy (BLE). Alerts can be exchanged locally without an internet connection or central server.</p><div className="project-readme"><strong>Operation:</strong> Users store vehicle details locally and enable Driving Mode. Standard vehicle profiles listen for alerts; an ambulance profile or temporary emergency profile can broadcast them. Nearby devices can deduplicate, expire, and relay eligible messages while the app is open. Alerts contain an emergency type, short-lived message ID, expiry and forwarding limits, and vehicle colour and plate details. The receiving device plays a two-beep cue and can announce the alert using installed offline speech.<br /><br /><strong>Implementation:</strong> Flutter and Dart provide the app; native Kotlin and Windows runner code handle BLE and offline speech on supported platforms. BLE is implemented for Android and Windows; iOS, web, Linux, and macOS are not supported by the current BLE implementation.</div><div className="about-note">Academic demonstration prototype. Messages are unauthenticated and delivery is not guaranteed. The app does not contact emergency services or grant traffic priority.</div><div className="project-meta"><span>Flutter · Dart</span><span>Bluetooth Low Energy</span><span>MIT License</span></div><div className="project-links"><a className="button primary" href="https://github.com/bhavishbn/EVMN" target="_blank" rel="noreferrer">Repository ↗</a><a className="button" href="https://github.com/bhavishbn/EVMN#readme" target="_blank" rel="noreferrer">README</a></div></div>
      </article>
      <div className="more-projects"><span>Additional repositories</span><a href="https://github.com/bhavishbn?tab=repositories" target="_blank" rel="noreferrer">Browse all repositories ↗</a></div>
    </div>
  </section>
  <section className="skills-section" id="skills" aria-labelledby="skills-title">
    <div className="page">
      <div className="section-heading"><div className="eyebrow">Technical profile</div><h2 id="skills-title">Skills &amp; technologies</h2><p>Languages, frameworks, and tools I use to build practical software.</p></div>
      <div className="skills-grid">
        <article className="skill-group"><h3>Programming languages</h3><div className="skill-tags"><span className="skill-tag">Python</span><span className="skill-tag">Dart</span><span className="skill-tag">Java</span><span className="skill-tag">C</span><span className="skill-tag">C++</span><span className="skill-tag">JavaScript</span><span className="skill-tag">Kotlin</span></div></article>
        <article className="skill-group"><h3>Web</h3><div className="skill-tags"><span className="skill-tag">HTML</span><span className="skill-tag">CSS</span><span className="skill-tag">Vanilla JavaScript</span></div></article>
        <article className="skill-group"><h3>Frameworks &amp; services</h3><div className="skill-tags"><span className="skill-tag">FastAPI</span><span className="skill-tag">Django</span><span className="skill-tag">Flask</span><span className="skill-tag">Flutter</span><span className="skill-tag">Supabase</span><span className="skill-tag">Realtime APIs</span><span className="skill-tag">Docker</span><span className="skill-tag">Fast2SMS</span><span className="skill-tag">EmailJS</span><span className="skill-tag">OpenAI APIs</span><span className="skill-tag">Hugging Face APIs</span></div></article>
        <article className="skill-group"><h3>Databases &amp; tools</h3><div className="skill-tags"><span className="skill-tag">PostgreSQL</span><span className="skill-tag">MySQL</span><span className="skill-tag">SQLite</span><span className="skill-tag">SQLAlchemy</span></div></article>
      </div>
    </div>
  </section>
  <section className="about-section" id="about" aria-labelledby="about-title"><div className="page about-grid"><div><div className="eyebrow">Profile</div><h2 id="about-title">Education</h2></div><div><p>Bachelor of Computer Science and Engineering at Government Engineering College, Hassan, Karnataka.</p><div className="about-note">Third year · September 2024 – November 2028</div></div></div></section>
  <section className="contact-section" id="contact" aria-labelledby="contact-title">
    <div className="page contact-layout">
      <div className="contact-copy"><div className="eyebrow">Contact</div><h2 id="contact-title">Enquiries</h2><p>Use the form for project discussions, collaboration requests, or technical questions.</p></div>
      <section className="contact-card" aria-label="Contact form">
        <p className="contact-intro">Messages should relate to projects or technical work.</p>
        <form id="contact-form" action="https://formsubmit.co/bhavish777bn@gmail.com" method="POST">
          <input type="hidden" name="_subject" value="Portfolio contact message" />
          <input type="hidden" name="_template" value="table" />
          <input type="hidden" name="_captcha" value="false" />
          <div className="contact-row"><label>Your name<input name="name" autoComplete="name" placeholder="Jane Doe" required maxLength="100" /></label><label>Your email<input name="email" type="email" autoComplete="email" placeholder="jane@example.com" required maxLength="254" /></label></div>
          <label>Subject<input name="subject" placeholder="What would you like to talk about?" required maxLength="160" /></label>
          <label>Message<textarea name="message" rows="4" placeholder="Share a few details…" required minLength="10" maxLength="5000"></textarea></label>
          <label className="contact-trap" aria-hidden="true">Leave this field empty<input name="_honey" tabIndex={-1} autoComplete="off" /></label>
          <div className="contact-submit"><button className="button primary" id="contact-submit" type="submit">Send message <span aria-hidden="true">↗</span></button><span className="contact-status" id="contact-status" role="status" aria-live="polite">Your message will be emailed directly to Bhavish.</span></div>
        </form>
      </section>
    </div>
  </section>
  <footer><div className="page"><span>© 2026 BHAVISH B N</span><span>GitHub · @bhavishbn</span></div></footer>
</div>

  )
}
