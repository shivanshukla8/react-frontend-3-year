import { Leaf, Flame, ShieldCheck, Truck, ArrowRight } from "lucide-react";
import Card from "../components/molecule/card";
import CardData from "../sampleData/cardData";

const HomeDetail = () => {
  // Show only top 3 featured species on homepage
  const featuredWoods = CardData.slice(0, 3);

  return (
    <div className="home-feature-container">
      {/* 1. HERO SECTION */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="section-tag" style={{ color: "var(--wood-accent-light)" }}>Established Timber Merchants</span>
          <h1>Nature's Finest Timber, Masterfully Crafted.</h1>
          <p>
            We supply architects, premium builders, and master craftsmen with premium-grade hardwood and sustainable timbers. Hand-inspected and dried to precise standards.
          </p>
          <div className="hero-actions">
            <button className="hero-btn-primary" onClick={() => window.location.href = "/woods"}>
              Explore Inventory
            </button>
            <button className="hero-btn-secondary" onClick={() => window.location.href = "/contact"}>
              Consult an Expert
            </button>
          </div>
        </div>
      </section>

      {/* 2. STATS OVERLAY / STRIP */}
      <section className="about-stats" style={{ padding: "0 8% 60px", justifyContent: "space-around", flexWrap: "wrap" }}>
        <div className="stat" style={{ textAlign: "center" }}>
          <h2>100%</h2>
          <p>Sustainably Sourced</p>
        </div>
        <div className="stat" style={{ textAlign: "center" }}>
          <h2>8% - 12%</h2>
          <p>Kiln-Dried Moisture Control</p>
        </div>
        <div className="stat" style={{ textAlign: "center" }}>
          <h2>15+ Species</h2>
          <p>Exotic Hard & Softwoods</p>
        </div>
        <div className="stat" style={{ textAlign: "center" }}>
          <h2>12 Years</h2>
          <p>Structural Timber Grading</p>
        </div>
      </section>

      {/* 3. KEY STRENGTHS / FEATURES SECTION */}
      <section className="features-section">
        <div className="section-heading-container">
          <span className="section-tag">Quality Standards</span>
          <h2 className="section-heading">Why Choose Mywoods?</h2>
          <p style={{ color: "var(--text-muted)", marginTop: "10px" }}>
            We maintain total control over our supply chain to deliver timber that is dimensionally stable and beautiful.
          </p>
        </div>

        <div className="features-grid">
          <div className="feature-box">
            <div className="feature-icon-wrapper">
              <Leaf className="feature-icon" />
            </div>
            <h3>Sustainably Harvested</h3>
            <p>
              All timber is sourced from state-certified, sustainably managed forests that adhere to strict reforestation mandates.
            </p>
          </div>

          <div className="feature-box">
            <div className="feature-icon-wrapper">
              <Flame className="feature-icon" />
            </div>
            <h3>Precision Kiln Drying</h3>
            <p>
              Our lumber undergoes weeks of slow kiln-drying to reduce moisture content down to 8-12%, avoiding future warping or cracking.
            </p>
          </div>

          <div className="feature-box">
            <div className="feature-icon-wrapper">
              <ShieldCheck className="feature-icon" />
            </div>
            <h3>Timber Grading Checks</h3>
            <p>
              Each log is visually graded and ultrasonic-tested for hidden structural flaws, ensuring absolute structural integrity.
            </p>
          </div>

          <div className="feature-box">
            <div className="feature-icon-wrapper">
              <Truck className="feature-icon" />
            </div>
            <h3>Reliable Distribution</h3>
            <p>
              Safe flatbed delivery and custom heavy-crate wrapping options ensure your premium timber reaches your workshop damage-free.
            </p>
          </div>
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS PREVIEW */}
      <section className="catalog-preview" style={{ padding: "60px 8% 80px" }}>
        <div className="section-heading-container">
          <span className="section-tag">Exotic Collection</span>
          <h2 className="section-heading">Featured Species</h2>
          <p style={{ color: "var(--text-muted)", marginTop: "10px" }}>
            A curated selection of our finest grade-A hardwoods available for immediate delivery.
          </p>
        </div>

        <div className="cardsClass" style={{ padding: "0", marginBottom: "40px" }}>
          {featuredWoods.map((item) => (
            <Card key={item._id || item.id} item={item} />
          ))}
        </div>

        <div style={{ textAlign: "center" }}>
          <button 
            className="hero-btn-primary" 
            onClick={() => window.location.href = "/woods"}
            style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}
          >
            View Complete Inventory <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* 5. BRAND STORY BANNER */}
      <section className="about-container" style={{ padding: "80px 8%", background: "var(--card-bg)" }}>
        <div className="about-image">
          <img src="https://images.unsplash.com/photo-1448375240586-882707db888b?w=800" alt="Timber Yard" />
        </div>
        <div className="about-content">
          <span className="about-tag">Heritage</span>
          <h1>Generations of Forest Management</h1>
          <p>
            At Mywoods, timber is not just a commodity — it is a legacy. For over a decade, we have partnered with traditional foresters to source raw logs under ethical logging practices. 
          </p>
          <p style={{ color: "var(--text-muted)" }}>
            We work directly with structural engineers, interior architects, and handcraft enthusiasts, providing custom thicknesses and milling profiles to turn natural timber into timeless masterpieces.
          </p>
          <button onClick={() => window.location.href = "/about"}>Read Our Story</button>
        </div>
      </section>
    </div>
  );
};

export default HomeDetail;