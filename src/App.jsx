
import { useState, useEffect, useRef } from "react";
import "./App.css";

const schemes = [
  {
    id: 1,
    icon: "🎓",
    title: "National Scholarship Portal",
    category: "Education",
    description: "A platform to discover scholarship opportunities for students.",
    tag: "Students",
    benefits: "Discover scholarship programs offered by different government departments.",
    eligibility: "Requirements vary by scholarship, including education level and other criteria.",
    action: "Visit the official National Scholarship Portal to explore available scholarships."
  },
  {
    id: 2,
    icon: "🌾",
    title: "PM-KISAN",
    category: "Agriculture",
    description: "An income-support scheme for eligible farmer families.",
    tag: "Farmers",
    benefits: "Eligible farmer families may receive financial support under the scheme.",
    eligibility: "Eligibility depends on the scheme's farmer and landholding rules.",
    action: "Check the official PM-KISAN portal for eligibility and application information."
  },
  {
    id: 3,
    icon: "🏥",
    title: "Ayushman Bharat PM-JAY",
    category: "Healthcare",
    description: "Government-supported health coverage for eligible families.",
    tag: "Families",
    benefits: "Eligible families can access covered healthcare services under the programme.",
    eligibility: "Eligibility depends on the applicable beneficiary criteria.",
    action: "Check the official PM-JAY website or an authorised help centre."
  },
  {
    id: 4,
    icon: "💼",
    title: "National Career Service",
    category: "Employment",
    description: "Explore employment and career-related services.",
    tag: "Job seekers",
    benefits: "Access career information, job opportunities and employment services.",
    eligibility: "Services and requirements vary depending on the opportunity.",
    action: "Explore the official National Career Service portal."
  },
  {
    id: 5,
    icon: "🏠",
    title: "PM Awas Yojana",
    category: "Housing",
    description: "Explore housing support programmes for eligible households.",
    tag: "Families",
    benefits: "Eligible households may receive assistance under applicable housing programmes.",
    eligibility: "Criteria depend on the scheme component and household circumstances.",
    action: "Check the official PMAY portal for current guidelines."
  }
];

const initialMembers = [
  { id: 1, name: "You", age: "25", role: "Primary member", occupation: "Other", location: "India" },
  { id: 2, name: "Family member 2", age: "45", role: "Parent", occupation: "Other", location: "India" },
  { id: 3, name: "Family member 3", age: "18", role: "Student", occupation: "Student", location: "India" },
  { id: 4, name: "Family member 4", age: "65", role: "Senior citizen", occupation: "Retired", location: "India" },
];

const emptyForm = {
  name: "",
  age: "",
  role: "Family member",
  occupation: "",
  location: "",
};
const initialApplications = [
  {
    id: 1,
    scheme: "National Scholarship Portal",
    reference: "DEMO-2026-001",
    date: "2026-10-20",
    status: "Under Review",
  },
];

const emptyApplicationForm = {
  scheme: "",
  reference: "",
  date: "",
  status: "Submitted",
};

function App() {
  const [members, setMembers] = useState(initialMembers);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [analysisRun, setAnalysisRun] = useState(false);
  const [applications, setApplications] = useState(initialApplications);
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [applicationForm, setApplicationForm] = useState(emptyApplicationForm);
  function updateApplicationField(event) {
  const { name, value } = event.target;

  setApplicationForm((prev) => ({
    ...prev,
    [name]: value,
  }));
}

function handleApplicationSubmit(event) {
  event.preventDefault();

  const newApplication = {
    ...applicationForm,
    id: Date.now(),
  };

  setApplications((prev) => [...prev, newApplication]);
  setApplicationForm(emptyApplicationForm);
  setShowApplicationForm(false);
}

function updateApplicationStatus(id, status) {
  setApplications((prev) =>
    prev.map((app) =>
      app.id === id ? { ...app, status } : app
    )
  );
}

function removeApplication(id) {
  setApplications((prev) =>
    prev.filter((app) => app.id !== id)
  );
}
  const schemeSectionRef = useRef(null);
  const schemeDetailRef = useRef(null);
  const [theme, setTheme] = useState(() => {
  return localStorage.getItem("anvaya-theme") || "light";
  
});

useEffect(() => {
  localStorage.setItem("anvaya-theme", theme);
}, [theme]);
  const [schemeSearch, setSchemeSearch] = useState("");
const [selectedCategory, setSelectedCategory] = useState("All");
const [selectedScheme, setSelectedScheme] = useState(null);

const categories = [
  "All",
  "Education",
  "Agriculture",
  "Healthcare",
  "Employment",
  "Housing"
];

const filteredSchemes = schemes.filter((scheme) => {
  const matchesSearch =
    scheme.title.toLowerCase().includes(schemeSearch.toLowerCase()) ||
    scheme.description.toLowerCase().includes(schemeSearch.toLowerCase()) ||
    scheme.tag.toLowerCase().includes(schemeSearch.toLowerCase());

  const matchesCategory =
    selectedCategory === "All" ||
    scheme.category === selectedCategory;

  return matchesSearch && matchesCategory;
});

// ANVAYA DEMO BENEFIT ANALYZER

const analyzerMatches = [];

if (members.some((member) => member.occupation === "Student")) {
  analyzerMatches.push({
    scheme: schemes.find((scheme) => scheme.id === 1),
    reason: "A student is listed in your household."
  });
}

if (members.some((member) => member.occupation === "Farmer")) {
  analyzerMatches.push({
    scheme: schemes.find((scheme) => scheme.id === 2),
    reason: "A farmer is listed in your household."
  });
}

if (members.some((member) => member.occupation === "Unemployed")) {
  analyzerMatches.push({
    scheme: schemes.find((scheme) => scheme.id === 4),
    reason: "A household member is marked as unemployed."
  });
}

const analyzerNeedsReview = schemes.filter(
  (scheme) => scheme.id === 3 || scheme.id === 5
);
function openScheme(scheme) {
  setSelectedScheme(scheme);

  setTimeout(() => {
    schemeDetailRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }, 100);
}

function goToSchemes() {
  schemeSectionRef.current?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}
  function openAddForm() {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  }

  function openEditForm(member) {
    setEditingId(member.id);
    setForm({
      name: member.name,
      age: member.age,
      role: member.role,
      occupation: member.occupation,
      location: member.location,
    });
    setShowForm(true);
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (editingId !== null) {
      setMembers((previous) =>
        previous.map((member) =>
          member.id === editingId
            ? { ...member, ...form }
            : member
        )
      );
    } else {
      setMembers((previous) => [
        ...previous,
        { ...form, id: Date.now() },
      ]);
    }

    setForm(emptyForm);
    setShowForm(false);
    setEditingId(null);
  }

  function removeMember(id) {
    if (window.confirm("Are you sure you want to remove this family member?")) {
      setMembers((previous) =>
        previous.filter((member) => member.id !== id)
      );
    }
  }

  function updateField(event) {
    const { name, value } = event.target;
    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  return (
    <div className="app" data-theme={theme}>
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <svg viewBox="0 0 48 48" fill="none">
              <path d="M8 23 L24 9 L40 23" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M13 21 V38 H35 V21" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="24" cy="25" r="4" fill="currentColor" />
              <path d="M17 34 Q24 27 31 34" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>
          <div className="brand-text">
            <h2>ANVAYA</h2>
            <span>The Right Opportunity, at the Right Time</span>
          </div>
        </div>

        <p className="nav-label">WORKSPACE</p>

        <nav>
          <a className="nav-item active" href="#dashboard">▦ <span>Dashboard</span></a>
          <a className="nav-item" href="#family">♧ <span>My Family</span></a>
          <a className="nav-item" href="#schemes">◈ <span>Explore Schemes</span></a>
          <a className="nav-item" href="#analyzer">◎ <span>Benefit Analyzer</span></a>
          <a className="nav-item" href="#applications">▤ <span>Applications</span></a>
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <span>✦</span>
            <h4>Need assistance?</h4>
            <p>We're here to help you discover your benefits.</p>
            <button>Get Help ↗</button>
          </div>
          <div className="profile-mini">
            <div className="avatar">U</div>
            <div><strong>My Account</strong><small>Welcome to ANVAYA</small></div>
          </div>
        </div>
      </aside>

      <main className="main-content" id="dashboard">
        <header className="topbar">
          <div className="breadcrumb">Workspace / <strong>Dashboard</strong></div>
          <div className="top-actions">
  <button className="language">文 English⌄</button>

  <button
    type="button"
    className="theme-toggle"
    onClick={() =>
      setTheme((current) => current === "light" ? "dark" : "light")
    }
    aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
  >
    {theme === "light" ? "🌙 Dark" : "☀️ Light"}
  </button>

  <button className="notification">♧</button>
  <div className="avatar">U</div>
</div>
        </header>

        <section className="welcome">
          <div>
            <p className="eyebrow">YOUR FAMILY BENEFITS, SIMPLIFIED</p>
            <h1>Every benefit begins<br />with <span>awareness.</span></h1>
            <p className="welcome-text">
              Discover government schemes, understand your eligibility,
              and make sure your family never misses an opportunity.
            </p>
            <button
              className="primary-btn"
              onClick={() => document.getElementById("family").scrollIntoView({ behavior: "smooth" })}
            >
              Explore your family benefits <span>→</span>
            </button>
          </div>

          <div className="welcome-art">
            <div className="art-circle">
              <div className="art-inner">✦</div>
              <span className="floating-icon icon-one">🏡</span>
              <span className="floating-icon icon-two">🎓</span>
              <span className="floating-icon icon-three">🌱</span>
              <span className="floating-icon icon-four">♡</span>
            </div>
            <p>One family. Many possibilities.</p>
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon teal">♧</div>
            <p>FAMILY MEMBERS</p>
            <h2>{String(members.length).padStart(2, "0")}</h2>
            <small>Across your household</small>
          </div>
          <div className="stat-card">
            <div className="stat-icon gold">✧</div>
            <p>SCHEMES TO EXPLORE</p>
            <h2>12</h2>
            <small>Sample discovery count</small>
          </div>
          <div className="stat-card">
            <div className="stat-icon purple">◎</div>
            <p>POTENTIAL MATCHES</p>
            <h2>08</h2>
            <small>Eligibility needs verification</small>
          </div>
          <div className="stat-card">
            <div className="stat-icon blue">▤</div>
            <p>APPLICATIONS</p>
            <h2>03</h2>
            <small>Sample tracked applications</small>
          </div>
        </section>

        <section className="section" id="family">
          <div className="section-heading">
            <div>
              <p className="eyebrow">HOUSEHOLD OVERVIEW</p>
              <h2>Your family, one view.</h2>
              <p>Benefits discovery starts with understanding your household.</p>
            </div>
            <button className="outline-btn" onClick={openAddForm}>
              + Add member
            </button>
          </div>

          {showForm && (
            <form className="family-form" onSubmit={handleSubmit}>
              <h3>{editingId !== null ? "Edit family member" : "Add a family member"}</h3>

              <div className="form-grid">
                <label>
                  Full name *
                  <input
                    name="name"
                    value={form.name}
                    onChange={updateField}
                    placeholder="Enter full name"
                    required
                  />
                </label>

                <label>
                  Age *
                  <input
                    name="age"
                    type="number"
                    min="0"
                    max="120"
                    value={form.age}
                    onChange={updateField}
                    placeholder="Enter age"
                    required
                  />
                </label>

                <label>
                  Relationship
                  <select name="role" value={form.role} onChange={updateField}>
                    <option>Family member</option>
                    <option>Parent</option>
                    <option>Spouse</option>
                    <option>Child</option>
                    <option>Sibling</option>
                    <option>Grandparent</option>
                    <option>Other</option>
                  </select>
                </label>

                <label>
                  Occupation
                  <select name="occupation" value={form.occupation} onChange={updateField}>
                    <option value="">Select occupation</option>
                    <option>Student</option>
                    <option>Farmer</option>
                    <option>Employed</option>
                    <option>Self-employed</option>
                    <option>Homemaker</option>
                    <option>Retired</option>
                    <option>Unemployed</option>
                    <option>Other</option>
                  </select>
                </label>

                <label className="full-width">
                  Location
                  <input
                    name="location"
                    value={form.location}
                    onChange={updateField}
                    placeholder="City, State"
                  />
                </label>
              </div>

              <div className="form-actions">
                <button type="submit" className="primary-btn">
                  {editingId !== null ? "Save changes" : "Add family member"}
                </button>
                <button
                  type="button"
                  className="outline-btn"
                  onClick={() => {
                    setShowForm(false);
                    setEditingId(null);
                    setForm(emptyForm);
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          <div className="family-card">
            {members.map((member) => (
              <div className="family-member" key={member.id}>
                <div className="member-avatar">
  {member.name.charAt(0).toUpperCase()}
</div>
                <div className="member-details">
                  <strong>{member.name}</strong>
                  <small>
                    {member.role} · Age {member.age}
                  </small>
                  <small>
                    {member.occupation || "Occupation not added"} · {member.location || "Location not added"}
                  </small>
                </div>
                <div className="member-actions">
                  <button onClick={() => openEditForm(member)}>Edit</button>
                  <button onClick={() => removeMember(member.id)}>Remove</button>
                </div>
              </div>
            ))}
          </div>

          <p className="demo-note">
            Demo mode: family details are stored temporarily in this browser session.
          </p>
        </section>

        <section
  className="section"
  id="schemes"
  ref={schemeSectionRef}
>
  <div className="section-heading">
    <div>
      <p className="eyebrow">PERSONALIZED DISCOVERY</p>
      <h2>Explore opportunities.</h2>
      <p>Find government programmes worth exploring for your family.</p>
    </div>
  </div>

  <div className="scheme-search">
    <span>⌕</span>
    <input
      type="text"
      placeholder="Search schemes, categories or beneficiaries..."
      value={schemeSearch}
      onChange={(event) => setSchemeSearch(event.target.value)}
    />
  </div>

  <div className="scheme-filters">
    {categories.map((category) => (
      <button
        key={category}
        className={
          selectedCategory === category ? "filter-btn active" : "filter-btn"
        }
        onClick={() => setSelectedCategory(category)}
      >
        {category}
      </button>
    ))}
  </div>

  <p className="scheme-results">
    Showing {filteredSchemes.length} scheme
    {filteredSchemes.length !== 1 ? "s" : ""}
  </p>

  <div className="scheme-grid">
    {filteredSchemes.map((scheme) => (
      <article className="scheme-card" key={scheme.id}>
        <div className="scheme-top">
          <span className="scheme-icon">{scheme.icon}</span>
          <span className="scheme-category">{scheme.category}</span>
        </div>

        <h3>{scheme.title}</h3>
        <p>{scheme.description}</p>

        <div className="scheme-bottom">
          <span>{scheme.tag}</span>
          <button
            aria-label={`View details for ${scheme.title}`}
            onClick={() => setSelectedScheme(scheme)}
          >
            View details →
          </button>
        </div>
      </article>
    ))}
  </div>

  {filteredSchemes.length === 0 && (
    <div className="no-schemes">
      <h3>No schemes found</h3>
      <p>Try another search term or choose a different category.</p>
      <button
        className="outline-btn"
        onClick={() => {
          setSchemeSearch("");
          setSelectedCategory("All");
        }}
      >
        Clear filters
      </button>
    </div>
  )}

  {selectedScheme && (
    <div className="scheme-detail" ref={schemeDetailRef}>
      <div className="scheme-detail-heading">
        <div>
          <p className="eyebrow">SCHEME DETAILS</p>
          <h3>{selectedScheme.icon} {selectedScheme.title}</h3>
        </div>

        <button
          className="close-detail"
          onClick={() => setSelectedScheme(null)}
        >
          ✕
        </button>
      </div>

      <div className="detail-item">
        <strong>About this programme</strong>
        <p>{selectedScheme.description}</p>
      </div>

      <div className="detail-item">
        <strong>Potential benefits</strong>
        <p>{selectedScheme.benefits}</p>
      </div>

      <div className="detail-item">
        <strong>Eligibility overview</strong>
        <p>{selectedScheme.eligibility}</p>
      </div>

      <div className="detail-item">
        <strong>Next step</strong>
        <p>{selectedScheme.action}</p>
      </div>

      <p className="demo-note">
        Demonstration information only. Eligibility and current scheme
        guidelines must be verified through official government sources.
      </p>
    </div>
  )}
</section>

        <section className="section analyzer-section" id="analyzer">
  <div className="section-heading">
    <div>
      <p className="eyebrow">INTELLIGENT BENEFIT DISCOVERY</p>
      <h2>Your family's benefit analysis.</h2>
      <p>
        Discover government schemes worth exploring based on your
        household profile.
      </p>
    </div>
  </div>

  <div className="analyzer-panel">
    <div className="analyzer-intro">
      <div className="analyzer-symbol">✧</div>
      <div>
        <h3>Family Benefit Gap Analyzer</h3>
        <p>
          ANVAYA reviews the family information you've entered and
          identifies possible opportunities to investigate.
        </p>
      </div>
    </div>

    <div className="analyzer-household">
      <div>
        <strong>{members.length}</strong>
        <span>Family members</span>
      </div>
      <div>
        <strong>
          {members.filter((m) => m.occupation === "Student").length}
        </strong>
        <span>Students</span>
      </div>
      <div>
        <strong>
          {members.filter((m) => m.occupation === "Farmer").length}
        </strong>
        <span>Farmers</span>
      </div>
      <div>
        <strong>
          {members.filter((m) => m.occupation === "Unemployed").length}
        </strong>
        <span>Unemployed</span>
      </div>
    </div>

    <button
      className="primary-btn"
      onClick={() => setAnalysisRun(true)}
    >
      Analyze family benefits →
    </button>

    {!analysisRun && (
      <p className="demo-note">
        This demonstration uses the occupations in your family profile.
        Add or update family information before running the analysis.
      </p>
    )}

    {analysisRun && (
      <div className="analyzer-results">
        <div className="analyzer-results-heading">
          <div>
            <p className="eyebrow">ANALYSIS COMPLETE</p>
            <h3>Your discovery report</h3>
          </div>
          <span className="analyzer-status">Demo results</span>
        </div>

        <h4>Potential opportunities to explore</h4>

        {analyzerMatches.length > 0 ? (
          <div className="analyzer-results-grid">
            {analyzerMatches.map((item) => (
              <div className="analyzer-result-card" key={item.scheme.id}>
                <span className="scheme-icon">{item.scheme.icon}</span>
                <h4>{item.scheme.title}</h4>
                <p>{item.reason}</p>
                <button
                  className="text-btn"
                  onClick={() => openScheme(item.scheme)}
                >
                  Explore scheme →
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="analyzer-empty">
            <strong>No direct profile matches found.</strong>
            <p>
              Try adding more household information or exploring the
              complete scheme catalogue.
            </p>
          </div>
        )}

        <h4>Additional checks recommended</h4>

        <div className="analyzer-review-list">
          {analyzerNeedsReview.map((scheme) => (
            <div className="analyzer-review-item" key={scheme.id}>
              <span>{scheme.icon}</span>
              <div>
                <strong>{scheme.title}</strong>
                <p>
                  More household information and official criteria
                  checks are needed.
                </p>
              </div>
              <button
                className="text-btn"
                onClick={() => openScheme(scheme)}
              >
                View →
              </button>
            </div>
          ))}
        </div>

        <p className="demo-note">
          Important: These are preliminary discovery suggestions,
          not confirmed eligibility decisions. Actual eligibility
          depends on official scheme criteria and verification.
        </p>

        <button
          className="outline-btn"
          onClick={() => setAnalysisRun(false)}
        >
          Reset analysis
        </button>
      </div>
    )}
  </div>
</section>

        
<section className="section" id="applications">
  <div className="section-heading">
    <div>
      <span className="eyebrow">APPLICATION MANAGEMENT</span>
      <h2>Application Tracker</h2>
      <p>Keep track of your household's scheme applications.</p>
    </div>

    <button
      className="primary-btn"
      onClick={() => setShowApplicationForm(!showApplicationForm)}
    >
      {showApplicationForm ? "Cancel" : "+ Add Application"}
    </button>
  </div>

  {showApplicationForm && (
    <div className="card application-form-card">
      <h3>Add a new application</h3>

      <form onSubmit={handleApplicationSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>Scheme name</label>
            <select
              name="scheme"
              value={applicationForm.scheme}
              onChange={updateApplicationField}
              required
            >
              <option value="">Select a scheme</option>
              {schemes.map((scheme) => (
                <option key={scheme.id} value={scheme.name}>
                  {scheme.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Application reference</label>
            <input
              name="reference"
              value={applicationForm.reference}
              onChange={updateApplicationField}
              placeholder="Enter reference number"
              required
            />
          </div>

          <div className="form-group">
            <label>Application date</label>
            <input
              type="date"
              name="date"
              value={applicationForm.date}
              onChange={updateApplicationField}
              required
            />
          </div>

          <div className="form-group">
            <label>Current status</label>
            <select
              name="status"
              value={applicationForm.status}
              onChange={updateApplicationField}
            >
              <option>Submitted</option>
              <option>Under Review</option>
              <option>Approved</option>
              <option>Needs Action</option>
              <option>Rejected</option>
            </select>
          </div>
        </div>

        <button type="submit" className="primary-btn">
          Save Application
        </button>
      </form>
    </div>
  )}

  <div className="application-list">
    {applications.length === 0 ? (
      <div className="card empty-state">
        <h3>No applications yet</h3>
        <p>Add an application to start tracking its progress.</p>
      </div>
    ) : (
      applications.map((app) => (
        <div className="card application-card" key={app.id}>
          <div className="application-info">
            <span className="eyebrow">SCHEME APPLICATION</span>
            <h3>{app.scheme}</h3>
            <p>Reference: {app.reference}</p>
            <p>Date: {app.date}</p>
          </div>

          <div className="application-actions">
            <label>Status</label>
            <select
              value={app.status}
              onChange={(event) =>
                updateApplicationStatus(app.id, event.target.value)
              }
            >
              <option>Submitted</option>
              <option>Under Review</option>
              <option>Approved</option>
              <option>Needs Action</option>
              <option>Rejected</option>
            </select>

            <button
              className="text-btn"
              onClick={() => removeApplication(app.id)}
            >
              Remove
            </button>
          </div>
        </div>
      ))
    )}
  </div>

  <p className="demo-note">
    Demo tracker: application statuses are entered by the user and are not
    verified government updates. Application data is currently stored only
    in memory and will reset when the page is refreshed.
  </p>
</section>


        <footer>ANVAYA © 2026 · The Right Opportunity, at the Right Time.</footer>
      </main>
    </div>
  );
}

export default App;
