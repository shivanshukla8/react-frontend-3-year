import { useState } from "react";
import { useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle, Info, Calendar } from "lucide-react";
import CardData from "../sampleData/cardData";

const WoodDetailFeature = () => {
  const { id } = useParams();
  
  // Find the selected wood item from local database
  const wood = CardData.find(item => item._id === id || item.id === id);

  const [cftQuantity, setCftQuantity] = useState(50);
  const [userName, setUserName] = useState("");
  const [userPhone, setUserPhone] = useState("");
  const [inquired, setInquired] = useState(false);

  if (!wood) {
    return (
      <div style={{ textAlign: "center", padding: "120px 20px" }}>
        <Info size={48} style={{ color: "var(--wood-accent)", marginBottom: "16px" }} />
        <h2>Timber Species Not Found</h2>
        <p style={{ color: "var(--text-muted)", margin: "12px 0 30px" }}>
          The requested wood specification may have been archived or is temporarily unavailable.
        </p>
        <button
          onClick={() => window.location.href = "/woods"}
          style={{
            padding: "12px 24px",
            background: "var(--wood-primary)",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "700"
          }}
        >
          Return to Inventory
        </button>
      </div>
    );
  }

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    if (userName && userPhone) {
      setInquired(true);
    }
  };

  const calculatedEstimate = wood.pricePerUnit * cftQuantity;

  return (
    <div className="wood-detail-container">
      {/* Back button */}
      <button
        onClick={() => window.history.back()}
        style={{
          background: "transparent",
          border: "none",
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          cursor: "pointer",
          fontWeight: "700",
          color: "var(--wood-primary)",
          marginBottom: "40px",
          fontSize: "1rem"
        }}
      >
        <ArrowLeft size={16} /> Back to Catalog
      </button>

      {/* Grid Layout */}
      <div className="wood-detail-grid">
        {/* Left Column: Image */}
        <div className="detail-image-panel">
          <img src={wood.image} alt={wood.name} className="detail-main-image" />
          <div style={{
            marginTop: "20px",
            background: "rgba(120, 53, 15, 0.04)",
            border: "1px dashed rgba(120, 53, 15, 0.15)",
            padding: "16px",
            borderRadius: "8px",
            display: "flex",
            gap: "12px",
            alignItems: "flex-start"
          }}>
            <Info size={20} style={{ color: "var(--wood-primary)", flexShrink: 0 }} />
            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", margin: 0 }}>
              <strong>Visual Grading Note:</strong> Image represents standard grade pattern. Actual logs delivered may carry natural color fluctuations and grain flows.
            </p>
          </div>
        </div>

        {/* Right Column: Info & Form */}
        <div className="detail-info-panel">
          <span className="detail-category">{wood.category}</span>
          
          <h1 className="detail-title">{wood.name}</h1>
          <p className="detail-subtitle">{wood.category === "Hardwood" ? "Deciduous Broadleaf" : "Coniferous Evergreen"}</p>

          <p className="detail-description">{wood.description}</p>

          {/* Specifications Card */}
          <div className="detail-specs-card">
            <h3>Technical Specifications</h3>
            
            <div className="spec-grid">
              <div className="spec-item">
                <span className="spec-label">Country of Origin</span>
                <span className="spec-value">{wood.origin}</span>
              </div>

              <div className="spec-item">
                <span className="spec-label">Avg. Dry Density</span>
                <span className="spec-value">{wood.density} kg/m³</span>
              </div>

              <div className="spec-item">
                <span className="spec-label">Natural Color tone</span>
                <span className="color-indicator">
                  <span className="color-dot" style={{ backgroundColor: wood.color === "Golden Brown" ? "#854d0e" : wood.color === "Dark Brown" ? "#4b2e18" : wood.color === "Reddish Brown" ? "#7c3a26" : wood.color === "Honey" ? "#cf9b3c" : "#c49a6c" }}></span>
                  <span className="spec-value">{wood.color}</span>
                </span>
              </div>

              <div className="spec-item">
                <span className="spec-label">Availability</span>
                <span className={`availability-badge ${wood.available !== false ? "instock" : "outofstock"}`} style={{ display: "inline-block", width: "fit-content", marginTop: "4px" }}>
                  {wood.available !== false ? "In Stock" : "Out of Stock"}
                </span>
              </div>

              <div className="spec-item">
                <span className="spec-label">Grading Certificate</span>
                <span className="spec-value">Structural Grade-A</span>
              </div>

              <div className="spec-item">
                <span className="spec-label">Seasoning Process</span>
                <span className="spec-value">Kiln Dried (8%-12%)</span>
              </div>
            </div>
          </div>

          {/* Price & Booking Estimation */}
          <div className="detail-price-box">
            <h4>Unit Selling Price:</h4>
            <span className="detail-price-value">₹{wood.pricePerUnit.toLocaleString()} <span style={{ fontSize: "1rem", color: "var(--text-muted)", fontWeight: "normal" }}>/ Cubic Foot (CFT)</span></span>
          </div>

          {/* Form wrapper */}
          <div style={{ background: "var(--card-bg)", padding: "30px", borderRadius: "12px", border: "1px solid var(--border-color)", boxShadow: "var(--shadow-sm)" }}>
            <h3 style={{ fontSize: "1.3rem", marginBottom: "20px", display: "flex", alignItems: "center", gap: "8px" }}>
              <Calendar size={18} style={{ color: "var(--wood-accent-light)" }} /> Quote / Order Booking
            </h3>

            {inquired ? (
              <div style={{
                background: "rgba(20, 83, 45, 0.1)",
                color: "var(--wood-secondary)",
                padding: "20px",
                borderRadius: "8px",
                fontWeight: "600",
                fontSize: "0.95rem"
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                  <CheckCircle size={20} />
                  <span>Inquiry Logged Successfully!</span>
                </div>
                Thank you, {userName}. We have earmarked {cftQuantity} CFT of {wood.name}. A wholesale quotation of approximately ₹{calculatedEstimate.toLocaleString()} (taxes extra) along with freight options will be sent to your phone {userPhone} shortly.
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit}>
                <div style={{ marginBottom: "16px" }}>
                  <label style={{ display: "block", fontSize: "0.8rem", fontWeight: "700", textTransform: "uppercase", marginBottom: "6px" }}>
                    Volume Required (Cubic Feet / CFT)
                  </label>
                  <input
                    type="number"
                    min="10"
                    max="5000"
                    value={cftQuantity}
                    onChange={(e) => setCftQuantity(Number(e.target.value))}
                    style={{
                      width: "100%",
                      padding: "10px 14px",
                      borderRadius: "6px",
                      border: "1px solid var(--border-color)",
                      outline: "none"
                    }}
                    required
                  />
                  <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                    Estimated Cost: <strong>₹{calculatedEstimate.toLocaleString()}</strong>
                  </span>
                </div>

                <div style={{ marginBottom: "16px" }}>
                  <label style={{ display: "block", fontSize: "0.8rem", fontWeight: "700", textTransform: "uppercase", marginBottom: "6px" }}>
                    Your Name
                  </label>
                  <input
                    type="text"
                    placeholder="Rajesh Kumar"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "10px 14px",
                      borderRadius: "6px",
                      border: "1px solid var(--border-color)",
                      outline: "none"
                    }}
                    required
                  />
                </div>

                <div style={{ marginBottom: "20px" }}>
                  <label style={{ display: "block", fontSize: "0.8rem", fontWeight: "700", textTransform: "uppercase", marginBottom: "6px" }}>
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="+91 9876543210"
                    value={userPhone}
                    onChange={(e) => setUserPhone(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "10px 14px",
                      borderRadius: "6px",
                      border: "1px solid var(--border-color)",
                      outline: "none"
                    }}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="inquiry-btn"
                  style={{ width: "100%", padding: "12px" }}
                  disabled={wood.available === false}
                >
                  {wood.available !== false ? "Request Wholesale Quote" : "Archived / Out of Stock"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WoodDetailFeature;
