import { Shield, Award } from "lucide-react";

export default function AboutDetail() {
  return (
    <section className="about">
      <div className="about-container">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800"
            alt="Sustainable Wood Milling Yard"
          />
        </div>

        <div className="about-content">
          <span className="about-tag">Who We Are</span>

          <h1>Dedicated to Sustainable Timber Sourcing</h1>

          <p>
            For over a decade, Mywoods has operated as a trusted partner to structural builders, luxury furniture manufacturers, and design architects. We specialize in sourcing and seasoning the highest grades of hardwood and softwood species from sustainably managed forests in India and overseas.
          </p>

          <p style={{ color: "var(--text-muted)", marginBottom: "30px" }}>
            Our seasoning yards employ advanced dehumidification kilns, ensuring every log is conditioned to standard moisture levels before distribution. This rigorous seasoning process minimizes shrinkage, twisting, or splits, offering wood with outstanding structural reliability and natural luster.
          </p>

          <div className="about-stats">
            <div className="stat">
              <h2>100%</h2>
              <p>Certified Legal Logs</p>
            </div>

            <div className="stat">
              <h2>12+</h2>
              <p>Premium Species</p>
            </div>

            <div className="stat">
              <h2>25k+</h2>
              <p>CFT Warehoused</p>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "32px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <Shield style={{ color: "var(--wood-accent-light)", flexShrink: 0 }} size={24} />
              <div>
                <strong style={{ display: "block" }}>PEFC & FSC Registered Timbers</strong>
                <span style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>Ensuring fully traceable and ethical forest supply chains.</span>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <Award style={{ color: "var(--wood-accent-light)", flexShrink: 0 }} size={24} />
              <div>
                <strong style={{ display: "block" }}>Expert Grading Inspections</strong>
                <span style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>Every timber plank is visually checked and grade-certified.</span>
              </div>
            </div>
          </div>

          <button onClick={() => window.location.href = "/woods"}>Explore Timber Catalog</button>
        </div>
      </div>
    </section>
  );
}
