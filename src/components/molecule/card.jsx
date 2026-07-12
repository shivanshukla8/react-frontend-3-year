
import { Link } from "react-router-dom";

function Card({ item }) {
  const displayTitle = item.title || item.name || "Unnamed Timber";
  const displayCategory = item.category || (item.type ? item.type.charAt(0).toUpperCase() + item.type.slice(1) : "Wood");
  
  // Format price nicely
  const displayPrice = item.price || (item.pricePerUnit ? `₹${item.pricePerUnit.toLocaleString()} / CFT` : "Quote on Request");
  
  // Fallback wood image if none exists
  const displayImage = item.image || "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=600";

  return (
    <div className="card">
      <div className="card-image-wrapper">
        <img src={displayImage} alt={displayTitle} className="card-image" />
      </div>

      <div className="card-content">
        <span className="category">{displayCategory}</span>

        <h2>{displayTitle}</h2>

        <p>{item.description || "Premium graded timber, dried and selected for optimal construction and craftsmanship suitability."}</p>

        <div className="card-footer">
          <h3>{displayPrice}</h3>
          <Link to={`/woods/${item._id || item.id}`}>
            <button>View Details</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Card;