import { useState, useRef } from "react";
import axios from "axios";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const strengthColor = (s) => {
  const map = {
    "Excellent": "excellent",
    "Good": "good",
    "Average": "average",
    "Needs Improvement": "needs-improvement"
  };
  return map[s] || "";
};

const fillClass = (label) => {
  if (label.includes("Skill")) return "green";
  if (label.includes("Project")) return "cyan";
  if (label.includes("Education")) return "indigo";
  if (label.includes("Experience")) return "amber";
  return "rose";
};

function App() {
const [fileName, setFileName] = useState("");
const [score, setScore] = useState(0);
const [scoreBreakdown, setScoreBreakdown] = useState({});
const [skills, setSkills] = useState([]);
const [missingSkills, setMissingSkills] = useState([]);
const [careerMatches, setCareerMatches] = useState({});
const [roleDetails, setRoleDetails] = useState({});
const [selectedRole, setSelectedRole] = useState("");
const [strength, setStrength] = useState("");
const [recommendations, setRecommendations] = useState([]);
const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [phone, setPhone] = useState("");
const [education, setEducation] = useState("");
const [experience, setExperience] = useState("");
const [projects, setProjects] = useState([]);
const [loading, setLoading] = useState(false);
const [uploadMessage, setUploadMessage] = useState("");
const [uploadError, setUploadError] = useState("");
const [exporting, setExporting] = useState(false);

const reportRef = useRef(null);

const downloadPdf = async () => {
  if (!reportRef.current) return;
  setExporting(true);

  try {
    const el = reportRef.current;

    const restore = [];
    el.querySelectorAll("*").forEach((n) => {
      const bf = getComputedStyle(n).backdropFilter;
      if (bf && bf !== "none") {
        restore.push({ el: n, val: n.style.backdropFilter });
        n.style.backdropFilter = "none";
      }
    });

    const canvas = await html2canvas(el, {
      scale: 2,
      backgroundColor: "#0a0e1a",
      logging: false,
      useCORS: true,
      width: el.scrollWidth,
      height: el.scrollHeight,
    });

    restore.forEach((r) => { r.el.style.backdropFilter = r.val; });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pw = pdf.internal.pageSize.getWidth();
    const ph = pdf.internal.pageSize.getHeight();

    const m = 10;
    const iw = pw - m * 2;
    const ih = (canvas.height * iw) / canvas.width;
    const pageH = ph - m * 2;

    let pos = m;
    let remaining = ih;

    pdf.addImage(imgData, "PNG", m, pos, iw, ih);
    remaining -= pageH;

    while (remaining > 0) {
      pos -= pageH;
      pdf.addPage();
      pdf.addImage(imgData, "PNG", m, pos, iw, ih);
      remaining -= pageH;
    }

    pdf.save(`${(fileName || "resume").replace(".pdf", "")}-analysis.pdf`);
  } catch (err) {
    console.error("PDF export failed", err);
  } finally {
    setExporting(false);
  }
};

const handleFile = async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  setFileName(file.name);
  setLoading(true);
  setUploadError("");
  setUploadMessage("Uploading resume...");

  try {
    const formData = new FormData();
    formData.append("file", file);
    const response = await axios.post("http://127.0.0.1:8000/analyze", formData);
    const data = response.data;

    setUploadMessage("Resume analyzed successfully.");
    setScore(data.resume_score || 0);
    setScoreBreakdown(data.score_breakdown || {});
    setSkills(data.skills_found || []);
    setMissingSkills(data.missing_skills || []);
    setCareerMatches(data.career_matches || {});
    setRoleDetails(data.role_details || {});
    setStrength(data.resume_strength || "");
    setRecommendations(data.recommendations || []);
    setName(data.name || "");
    setEmail(data.email || "");
    setPhone(data.phone || "");
    setEducation(data.education || "");
    setExperience(data.experience || "");
    setProjects(data.projects || []);
  } catch (error) {
    console.error(error);
    setUploadMessage("");
    setUploadError("Backend connection failed. Please check that the API server is running.");
  } finally {
    setLoading(false);
    e.target.value = "";
  }
};

return (
  <div className="app-container">
    <div className="bg-grid" />
    <div className="bg-orbs">
      <span className="orb1" />
      <span className="orb2" />
      <span className="orb3" />
    </div>

    <div className="app-inner">
      {score > 0 && (
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
          <div
            onClick={exporting ? undefined : downloadPdf}
            style={{
              padding: "10px 22px",
              borderRadius: "10px",
              border: "1px solid rgba(99, 102, 241, 0.4)",
              background: exporting ? "rgba(99,102,241,0.06)" : "linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(6, 182, 212, 0.1))",
              color: exporting ? "#64748b" : "#a5b4fc",
              fontFamily: "inherit",
              fontSize: "0.9rem",
              fontWeight: 600,
              cursor: exporting ? "not-allowed" : "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              userSelect: "none",
              transition: "all 0.25s ease",
              pointerEvents: exporting ? "none" : "auto",
            }}
            onMouseEnter={(e) => {
              if (!exporting) {
                e.currentTarget.style.background = "linear-gradient(135deg, rgba(99, 102, 241, 0.25), rgba(6, 182, 212, 0.18))";
                e.currentTarget.style.boxShadow = "0 0 25px rgba(99, 102, 241, 0.2)";
                e.currentTarget.style.transform = "translateY(-1px)";
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(6, 182, 212, 0.1))";
              e.currentTarget.style.boxShadow = "none";
              e.currentTarget.style.transform = "none";
            }}
          >
            {exporting ? "Generating PDF..." : "Download PDF Report"}
          </div>
        </div>
      )}

      <div className="app-header">
        <h1>
          <span className="title-icon">🤖</span>{" "}
          <span className="gradient-text">AI Resume Analyzer</span>
        </h1>
        <p>
          Upload your resume for instant ATS scoring, deep skill analysis,
          career matching, and smart recommendations.
        </p>
      </div>

      {/* UPLOAD */}
      <label className={`upload-zone${loading ? " loading" : ""}`}>
        <input type="file" accept=".pdf" style={{ display: "none" }} onChange={handleFile} disabled={loading} />
        <span className="upload-icon">📄</span>
        <h2>{loading ? "Analyzing your resume..." : "Drop your resume here"}</h2>
        <p>{fileName || "Click to upload (PDF)"}</p>
      </label>

      {/* STATUS */}
      {(loading || uploadMessage || uploadError) && (
        <div className={`status-bar${uploadError ? " error" : loading ? " info" : " success"}`}>
          <div>
            <div className="status-label">
              {uploadError ? "Upload failed" : loading ? "Analyzing" : "Complete"}
            </div>
            <p className="status-msg">
              {loading ? "Extracting text, scanning skills, computing scores..." : uploadError || uploadMessage}
            </p>
          </div>
          {fileName && <span className="file-badge">{fileName}</span>}
          {loading && (
            <div className="progress-track">
              <div className="progress-bar" />
            </div>
          )}
        </div>
      )}

      <div ref={reportRef}>
      {/* CANDIDATE PROFILE */}
      {(name || (email && email !== "Not Found") || (education && education !== "Not Found")) && (
        <div className="glass-card section-spacing">
          <h2 className="section-title">👤 Candidate Profile</h2>
          <div className="profile-grid">
            {name && name !== "Not Found" && (
              <div className="profile-item">
                <span className="label">Name</span>
                <span className="value">{name}</span>
              </div>
            )}
            {email && email !== "Not Found" && (
              <div className="profile-item">
                <span className="label">Email</span>
                <span className="value">{email}</span>
              </div>
            )}
            {phone && phone !== "Not Found" && (
              <div className="profile-item">
                <span className="label">Phone</span>
                <span className="value">{phone}</span>
              </div>
            )}
            {education && education !== "Not Found" && (
              <div className="profile-item">
                <span className="label">Education</span>
                <span className="value">{education}</span>
              </div>
            )}
            {experience && experience !== "Not Found" && (
              <div className="profile-item">
                <span className="label">Experience</span>
                <span className="value">{experience}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PROJECTS */}
      {projects.length > 0 && (
        <div className="glass-card section-spacing">
          <h2 className="section-title">📁 Projects Detected</h2>
          <div className="project-list">
            {projects.map((p, i) => (
              <span key={i} className="project-chip">{p}</span>
            ))}
          </div>
        </div>
      )}

      {/* STAT CARDS */}
      {(score > 0 || skills.length > 0) && (
        <div className="stat-row section-spacing">
          <div className="stat-card">
            <span className="stat-icon">⚡</span>
            <div className="stat-label">ATS Score</div>
            <div className="stat-value gradient-text">{score}%</div>
          </div>
          <div className="stat-card">
            <span className="stat-icon">🧠</span>
            <div className="stat-label">Skills Found</div>
            <div className="stat-value">{skills.length}</div>
          </div>
          <div className="stat-card">
            <span className="stat-icon">🚀</span>
            <div className="stat-label">Missing Skills</div>
            <div className="stat-value">{missingSkills.length}</div>
          </div>
        </div>
      )}

      {/* SCORE BREAKDOWN */}
      {Object.keys(scoreBreakdown).length > 0 && (
        <div className="glass-card section-spacing">
          <div className="breakdown-header">
            <div>
              <h2 className="section-title">📊 Score Breakdown</h2>
              <p className="section-sub">Every section's contribution to your ATS score</p>
            </div>
            <div className="score-badge">
              <div className="score-num">{score}%</div>
              <div className="score-label">Total</div>
            </div>
          </div>

          {Object.entries(scoreBreakdown).map(([cat, pts]) => (
            <div key={cat} className="breakdown-item">
              <div className="bd-header">
                <span className="bd-label">{cat}</span>
                <span className="bd-pts">{pts} / 50 pts</span>
              </div>
              <div className="bd-track">
                <div className={`bd-fill ${fillClass(cat)}`} style={{ width: `${pts * 2}%` }} />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* RESUME STRENGTH */}
      {strength && (
        <div className="glass-card section-spacing" style={{ textAlign: "center" }}>
          <h2 className="section-title" style={{ justifyContent: "center" }}>🏆 Resume Strength</h2>
          <div className={`strength-badge ${strengthColor(strength)}`}>
            {strength}
          </div>
        </div>
      )}

      {/* CAREER MATCH ANALYSIS */}
      {Object.keys(careerMatches).length > 0 && (
        <div className="section-spacing" style={{ animation: "fade-up 0.6s ease" }}>
          <h2 className="section-title">🎯 Career Match Analysis</h2>
          <p className="section-sub">How well your resume aligns with each role</p>

          <div className="glass-card" style={{ marginTop: 0 }}>
            {Object.entries(careerMatches).map(([role, pct]) => (
              <div key={role} className="career-bar">
                <div className="cb-header">
                  <span className="cb-label">{role}</span>
                  <span className="cb-pct" style={{ color: pct >= 60 ? "#4ade80" : pct >= 40 ? "#fbbf24" : "#f87171" }}>{pct}%</span>
                </div>
                <div className="cb-track">
                  <div className="cb-fill" style={{ width: `${pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* JOB ROLE TARGETING */}
      {Object.keys(roleDetails).length > 0 && (
        <div className="glass-card section-spacing">
          <h2 className="section-title">🎯 Job Role Targeting</h2>
          <p className="section-sub">Select a role to see exactly which skills you match and what's missing</p>

          <select className="role-select" value={selectedRole} onChange={(e) => setSelectedRole(e.target.value)}>
            <option value="">-- Choose a role --</option>
            {Object.keys(roleDetails).map((role) => (
              <option key={role} value={role}>{role}</option>
            ))}
          </select>

          {selectedRole && roleDetails[selectedRole] && (
            <div className="role-detail-card">
              <div className="role-detail-header">
                <h3 style={{ fontSize: "1.2rem", fontWeight: 700 }}>{selectedRole}</h3>
                <span className="role-match-badge">{roleDetails[selectedRole].percentage}% Match</span>
              </div>

              {roleDetails[selectedRole].matched_skills.length > 0 && (
                <div style={{ marginBottom: "20px" }}>
                  <p style={{ color: "#4ade80", fontWeight: 600, marginBottom: 10, fontSize: "0.9rem" }}>
                    ✅ Matched Skills ({roleDetails[selectedRole].matched_skills.length})
                  </p>
                  <div className="skill-cloud">
                    {roleDetails[selectedRole].matched_skills.map((s, i) => (
                      <span key={i} className="skill-tag matched">{s}</span>
                    ))}
                  </div>
                </div>
              )}

              {roleDetails[selectedRole].missing_skills.length > 0 && (
                <div>
                  <p style={{ color: "#f87171", fontWeight: 600, marginBottom: 10, fontSize: "0.9rem" }}>
                    ❌ Missing Skills ({roleDetails[selectedRole].missing_skills.length})
                  </p>
                  <div className="skill-cloud">
                    {roleDetails[selectedRole].missing_skills.map((s, i) => (
                      <span key={i} className="skill-tag missing">{s}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* DETECTED SKILLS */}
      {skills.length > 0 && (
        <div className="section-spacing">
          <h2 className="section-title">✅ Detected Skills</h2>
          <div className="skill-cloud" style={{ marginTop: 14 }}>
            {skills.map((s, i) => (
              <span key={i} className="skill-tag detected">{s}</span>
            ))}
          </div>
        </div>
      )}

      {/* MISSING SKILLS */}
      {missingSkills.length > 0 && (
        <div className="section-spacing">
          <h2 className="section-title">❌ Missing Skills</h2>
          <div className="skill-cloud" style={{ marginTop: 14 }}>
            {missingSkills.map((s, i) => (
              <span key={i} className="skill-tag missing-general">{s}</span>
            ))}
          </div>
        </div>
      )}

      {/* RECOMMENDATIONS */}
      {recommendations.length > 0 && (
        <div className="glass-card section-spacing">
          <h2 className="section-title">💡 Recommendations</h2>
          <ul className="rec-list">
            {recommendations.map((item, i) => (
              <li key={i} className="rec-item">
                <span className="rec-bullet">{i + 1}</span>
                <span className="rec-text">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      </div>
    </div>
  </div>
);
}

export default App;
