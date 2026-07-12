import { useEffect, useState, useMemo } from "react";
import { 
  Plus, Search, Trash2, Pencil, TreePine, 
  Layers, Info, DollarSign, Check, Loader2, AlertCircle, Users
} from "lucide-react";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

// API Server Address
const apiBase = import.meta.env.VITE_API_URL || "http://localhost:5000";
const API = `${apiBase}/api/woods`;

// Mock Fallback Data (if the Render backend is offline/cold-starting)
const SEED = [
  { _id: "s1", name: "Burmese Teak", type: "hardwood", description: "Highly durable gold-brown timber with natural oils. Resists weather and rot.", color: "Golden Brown", density: 660, origin: "Myanmar / India", pricePerUnit: 3200, available: true },
  { _id: "s2", name: "Indian Rosewood", type: "hardwood", description: "Striking dark grain patterns with extremely tough, warp-resistant fibers.", color: "Dark Brown", density: 780, origin: "North India", pricePerUnit: 2100, available: true },
  { _id: "s3", name: "Honduran Mahogany", type: "hardwood", description: "Deep reddish-brown hue that deepens over time. Highly stable.", color: "Reddish Brown", density: 580, origin: "Central America", pricePerUnit: 2800, available: true },
  { _id: "s4", name: "Himalayan Cedar", type: "softwood", description: "Aromatic softwood, highly resistant to insects. Ideal for joinery.", color: "Honey", density: 510, origin: "Himachal Pradesh, India", pricePerUnit: 1250, available: true },
  { _id: "s5", name: "American Walnut", type: "hardwood", description: "Luxurious chocolate-brown wood with fluid grains. Stable and high-impact.", color: "Dark Brown", density: 640, origin: "United States", pricePerUnit: 4100, available: true },
  { _id: "s6", name: "Siberian Larch", type: "softwood", description: "Highly resinous softwood with remarkable natural moisture resistance.", color: "Tan / Straw", density: 590, origin: "Siberia, Russia", pricePerUnit: 950, available: false }
];

// Color swatches mapping for visual table dots
const COLOR_MAP = [
  ["dark brown", "#4b2e18"], ["reddish", "#7c3a26"], ["light red", "#b34a3a"],
  ["red", "#8b3a2b"], ["light brown", "#c19a6b"], ["golden", "#c9902e"],
  ["honey", "#cf9b3c"], ["yellow", "#d4b56b"], ["cream", "#e6d8b8"],
  ["white", "#ece2cb"], ["black", "#2a2320"], ["grey", "#8c857c"],
  ["gray", "#8c857c"], ["tan", "#c49a6c"], ["brown", "#8b5a2b"],
];

function resolveColorHex(name = "") {
  const n = String(name).toLowerCase();
  for (const [key, hex] of COLOR_MAP) {
    if (n.includes(key)) return hex;
  }
  return "#b08d5b"; // generic wood tan
}

const BLANK_FORM = {
  name: "",
  type: "hardwood",
  origin: "",
  color: "",
  density: "",
  pricePerUnit: "",
  description: "",
  available: true
};

const CMS = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiStatus, setApiStatus] = useState("checking"); // live | fallback
  const [searchQuery, setSearchQuery] = useState("");
  
  // Tabs and session role state
  const [activeTab, setActiveTab] = useState("woods"); // "woods" | "users"
  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const userRole = useMemo(() => localStorage.getItem("userRole") || "user", []);
  
  // Modals state
  const [showAdd, setShowAdd] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  
  // Form and active item states
  const [formData, setFormData] = useState(BLANK_FORM);
  const [activeId, setActiveId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [toastMsg, setToastMsg] = useState(null);

  // Trigger temporary notification banners
  const triggerToast = (msg, isError = false) => {
    setToastMsg({ text: msg, error: isError });
    setTimeout(() => setToastMsg(null), 3500);
  };

  // 1. Fetch species list
  const loadData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const headers = {};
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }
      const response = await fetch(API, { headers });
      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("token");
        window.location.href = "/login";
        return;
      }
      if (!response.ok) throw new Error("API return error");
      const result = await response.json();
      
      if (Array.isArray(result)) {
        setData(result);
        setApiStatus("live");
      } else {
        throw new Error("Data format is not an array");
      }
    } catch (error) {
      console.warn("CMS API fetch failed. Using local storage/mock fallback:", error);
      
      // Look up local storage cache first, fallback to mock seed
      const cached = localStorage.getItem("mywoods_local_cache");
      if (cached) {
        setData(JSON.parse(cached));
      } else {
        setData(SEED);
        localStorage.setItem("mywoods_local_cache", JSON.stringify(SEED));
      }
      setApiStatus("fallback");
    } finally {
      setLoading(false);
    }
  };

  // 1b. Fetch users list
  const loadUsers = async () => {
    setLoadingUsers(true);
    try {
      const token = localStorage.getItem("token");
      const headers = {};
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }
      const response = await fetch(`${apiBase}/api/users`, { headers });
      if (response.status === 401 || response.status === 403) {
        console.warn("Unauthorized to view users.");
        return;
      }
      if (!response.ok) throw new Error("API return error");
      const result = await response.json();
      
      if (Array.isArray(result)) {
        setUsers(result);
      }
    } catch (error) {
      console.error("Failed to load users:", error);
    } finally {
      setLoadingUsers(false);
    }
  };

  // 1c. Delete User account
  const handleDeleteUser = async (userId) => {
    if (!window.confirm("Are you sure you want to permanently delete this user account?")) return;
    try {
      const token = localStorage.getItem("token");
      const headers = {};
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }
      const response = await fetch(`${apiBase}/api/users/${userId}`, {
        method: "DELETE",
        headers
      });
      if (response.status === 401 || response.status === 403) {
        triggerToast("Unauthorized action.", true);
        return;
      }
      if (!response.ok) throw new Error("Delete failed");
      triggerToast("User deleted successfully!");
      loadUsers();
    } catch (err) {
      console.error(err);
      triggerToast("Failed to delete user account.", true);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      window.location.href = "/login";
      return;
    }
    loadData();
    if (localStorage.getItem("userRole") === "admin") {
      loadUsers();
    }
  }, []);

  // Save changes locally to support fallback mode gracefully
  const saveLocalBackup = (updatedList) => {
    setData(updatedList);
    localStorage.setItem("mywoods_local_cache", JSON.stringify(updatedList));
  };

  // 2. Open Add Modal
  const handleOpenAdd = () => {
    setFormData(BLANK_FORM);
    setShowAdd(true);
  };

  // 3. Post (Add) Wood API call
  const handleAddSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    
    const payload = {
      name: formData.name.trim(),
      type: formData.type,
      origin: formData.origin.trim() || "India",
      color: formData.color.trim() || "Natural",
      density: Number(formData.density) || 600,
      pricePerUnit: Number(formData.pricePerUnit) || 1000,
      description: formData.description.trim(),
      available: !!formData.available
    };

    if (apiStatus === "live") {
      try {
        const token = localStorage.getItem("token");
        const headers = { "Content-Type": "application/json" };
        if (token) {
          headers["Authorization"] = `Bearer ${token}`;
        }
        const response = await fetch(API, {
          method: "POST",
          headers,
          body: JSON.stringify(payload),
        });

        if (response.status === 401 || response.status === 403) {
          localStorage.removeItem("token");
          window.location.href = "/login";
          return;
        }
        if (!response.ok) throw new Error("HTTP " + response.status);
        triggerToast(`Added "${payload.name}" successfully!`);
        setShowAdd(false);
        loadData();
      } catch (err) {
        console.error("API Create failed:", err);
        triggerToast("Failed to write to API. Added to local sandbox.", true);
        
        // Fallback local insert
        const newRecord = { ...payload, _id: `local-${Date.now()}` };
        saveLocalBackup([newRecord, ...data]);
        setShowAdd(false);
      } finally {
        setSaving(false);
      }
    } else {
      // Local fallback execution
      const newRecord = { ...payload, _id: `local-${Date.now()}` };
      saveLocalBackup([newRecord, ...data]);
      triggerToast(`Added "${payload.name}" to local sandbox!`);
      setShowAdd(false);
      setSaving(false);
    }
  };

  // 4. Open Edit Modal
  const handleOpenEdit = (item) => {
    setActiveId(item._id);
    setFormData({
      name: item.name,
      type: item.type || "hardwood",
      origin: item.origin || "",
      color: item.color || "",
      density: item.density || "",
      pricePerUnit: item.pricePerUnit || "",
      description: item.description || "",
      available: item.available !== false
    });
    setShowEdit(true);
  };

  // 5. Put (Edit) Wood API call
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      name: formData.name.trim(),
      type: formData.type,
      origin: formData.origin.trim(),
      color: formData.color.trim(),
      density: Number(formData.density),
      pricePerUnit: Number(formData.pricePerUnit),
      description: formData.description.trim(),
      available: !!formData.available
    };

    if (apiStatus === "live") {
      try {
        const token = localStorage.getItem("token");
        const headers = { "Content-Type": "application/json" };
        if (token) {
          headers["Authorization"] = `Bearer ${token}`;
        }
        const response = await fetch(`${API}/${activeId}`, {
          method: "PUT",
          headers,
          body: JSON.stringify(payload),
        });

        if (response.status === 401 || response.status === 403) {
          localStorage.removeItem("token");
          window.location.href = "/login";
          return;
        }
        if (!response.ok) throw new Error("HTTP " + response.status);
        triggerToast(`Updated "${payload.name}" successfully!`);
        setShowEdit(false);
        loadData();
      } catch (err) {
        console.error("API Update failed:", err);
        triggerToast("API Update failed. Saved to local sandbox.", true);
        
        // Fallback local update
        const updated = data.map(item => item._id === activeId ? { ...item, ...payload } : item);
        saveLocalBackup(updated);
        setShowEdit(false);
      } finally {
        setSaving(false);
      }
    } else {
      // Local fallback execution
      const updated = data.map(item => item._id === activeId ? { ...item, ...payload } : item);
      saveLocalBackup(updated);
      triggerToast(`Updated "${payload.name}" locally!`);
      setShowEdit(false);
      setSaving(false);
    }
  };

  // 6. Open Delete confirmation Modal
  const handleOpenDelete = (id) => {
    setActiveId(id);
    setShowDelete(true);
  };

  // 7. Delete Wood API call
  const handleDeleteConfirm = async () => {
    setSaving(true);
    const targetName = data.find(item => item._id === activeId)?.name || "Timber";

    if (apiStatus === "live") {
      try {
        const token = localStorage.getItem("token");
        const headers = { "Content-Type": "application/json" };
        if (token) {
          headers["Authorization"] = `Bearer ${token}`;
        }
        const response = await fetch(`${API}/${activeId}`, {
          method: "DELETE",
          headers
        });

        if (response.status === 401 || response.status === 403) {
          localStorage.removeItem("token");
          window.location.href = "/login";
          return;
        }
        if (!response.ok) throw new Error("HTTP " + response.status);
        triggerToast(`Removed "${targetName}" from ledger.`);
        setShowDelete(false);
        loadData();
      } catch (err) {
        console.error("API Delete failed:", err);
        triggerToast("API deletion failed. Removed from local sandbox.", true);
        
        const updated = data.filter(item => item._id !== activeId);
        saveLocalBackup(updated);
        setShowDelete(false);
      } finally {
        setSaving(false);
      }
    } else {
      const updated = data.filter(item => item._id !== activeId);
      saveLocalBackup(updated);
      triggerToast(`Removed "${targetName}" locally.`);
      setShowDelete(false);
      setSaving(false);
    }
  };

  // 8. Calculations & Filter search
  const filteredData = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return data;
    return data.filter(item => 
      item.name.toLowerCase().includes(q) ||
      (item.origin || "").toLowerCase().includes(q) ||
      (item.color || "").toLowerCase().includes(q) ||
      (item.type || "").toLowerCase().includes(q)
    );
  }, [data, searchQuery]);

  const stats = useMemo(() => {
    if (!data.length) return { count: 0, avgPrice: 0, avgDensity: 0, inStock: 0 };
    const count = data.length;
    const inStock = data.filter(item => item.available !== false).length;
    const totalPrice = data.reduce((acc, item) => acc + (Number(item.pricePerUnit) || 0), 0);
    const totalDensity = data.reduce((acc, item) => acc + (Number(item.density) || 0), 0);
    
    return {
      count,
      inStock,
      avgPrice: Math.round(totalPrice / count),
      avgDensity: Math.round(totalDensity / count)
    };
  }, [data]);

  const filteredUsers = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return users;
    return users.filter(user => 
      (user.name || "").toLowerCase().includes(q) ||
      (user.email || "").toLowerCase().includes(q) ||
      (user.role || "").toLowerCase().includes(q)
    );
  }, [users, searchQuery]);

  const userStats = useMemo(() => {
    if (!users.length) return { count: 0, admins: 0, staff: 0 };
    const count = users.length;
    const admins = users.filter(u => u.role === "admin").length;
    const staff = users.filter(u => u.role === "user").length;
    
    return {
      count,
      admins,
      staff
    };
  }, [users]);

  return (
    <div className="cms-container">
      {/* Toast alert overlay */}
      {toastMsg && (
        <div style={{
          position: "fixed",
          bottom: "30px",
          right: "30px",
          zIndex: 2000,
          background: toastMsg.error ? "#ef4444" : "var(--wood-secondary)",
          color: "white",
          padding: "16px 24px",
          borderRadius: "8px",
          boxShadow: "var(--shadow-lg)",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          fontWeight: "600"
        }}>
          {toastMsg.error ? <AlertCircle size={20} /> : <Check size={20} />}
          <span>{toastMsg.text}</span>
        </div>
      )}

      {/* Dashboard Top Header */}
      <div className="cms-dashboard-header">
        <div>
          <span className="section-tag">Staff Dashboard</span>
          <h1>Timber Ledger</h1>
          <p style={{ color: "var(--text-muted)", marginTop: "4px" }}>
            Status: {apiStatus === "live" ? (
              <span style={{ color: "var(--wood-secondary)", fontWeight: 700 }}>● Live Database Connected</span>
            ) : (
              <span style={{ color: "var(--wood-accent)", fontWeight: 700 }}>● Sandbox Fallback Active (Offline Mode)</span>
            )}
          </p>
        </div>
        
        {activeTab === "woods" && (
          <button className="cms-add-btn" onClick={handleOpenAdd}>
            <Plus size={18} /> Add New Timber
          </button>
        )}
      </div>

      {/* Tab Switcher (Show only if Admin) */}
      {userRole === "admin" && (
        <div style={{
          display: "flex",
          gap: "10px",
          marginBottom: "24px",
          borderBottom: "1px solid var(--border-color)"
        }}>
          <button
            onClick={() => { setActiveTab("woods"); setSearchQuery(""); }}
            style={{
              background: "transparent",
              border: "none",
              borderBottom: activeTab === "woods" ? "3px solid var(--wood-primary)" : "3px solid transparent",
              color: activeTab === "woods" ? "var(--wood-primary)" : "var(--text-muted)",
              padding: "12px 20px",
              fontWeight: "700",
              fontSize: "0.95rem",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              transition: "var(--transition)"
            }}
          >
            <TreePine size={16} /> Timber Ledger (Woods)
          </button>
          <button
            onClick={() => { setActiveTab("users"); setSearchQuery(""); }}
            style={{
              background: "transparent",
              border: "none",
              borderBottom: activeTab === "users" ? "3px solid var(--wood-primary)" : "3px solid transparent",
              color: activeTab === "users" ? "var(--wood-primary)" : "var(--text-muted)",
              padding: "12px 20px",
              fontWeight: "700",
              fontSize: "0.95rem",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              transition: "var(--transition)"
            }}
          >
            <Users size={16} /> Users Registry
          </button>
        </div>
      )}

      {/* Dashboard Stats Panel */}
      {activeTab === "woods" ? (
        <div className="cms-stats-row">
          <div className="cms-stat-card">
            <div className="cms-stat-icon-wrapper">
              <TreePine size={24} />
            </div>
            <div className="cms-stat-details">
              <h4>Total Species</h4>
              <p>{stats.count}</p>
            </div>
          </div>

          <div className="cms-stat-card">
            <div className="cms-stat-icon-wrapper">
              <Layers size={24} />
            </div>
            <div className="cms-stat-details">
              <h4>Active Stock</h4>
              <p>{stats.inStock} / {stats.count}</p>
            </div>
          </div>

          <div className="cms-stat-card">
            <div className="cms-stat-icon-wrapper">
              <DollarSign size={24} />
            </div>
            <div className="cms-stat-details">
              <h4>Average Price</h4>
              <p>₹{stats.avgPrice.toLocaleString()} / CFT</p>
            </div>
          </div>

          <div className="cms-stat-card">
            <div className="cms-stat-icon-wrapper">
              <Info size={24} />
            </div>
            <div className="cms-stat-details">
              <h4>Avg. Density</h4>
              <p>{stats.avgDensity} kg/m³</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="cms-stats-row">
          <div className="cms-stat-card">
            <div className="cms-stat-icon-wrapper">
              <Users size={24} />
            </div>
            <div className="cms-stat-details">
              <h4>Total Users</h4>
              <p>{userStats.count}</p>
            </div>
          </div>

          <div className="cms-stat-card">
            <div className="cms-stat-icon-wrapper">
              <Layers size={24} />
            </div>
            <div className="cms-stat-details">
              <h4>Admin Accounts</h4>
              <p>{userStats.admins}</p>
            </div>
          </div>

          <div className="cms-stat-card">
            <div className="cms-stat-icon-wrapper">
              <Info size={24} />
            </div>
            <div className="cms-stat-details">
              <h4>Staff Accounts</h4>
              <p>{userStats.staff}</p>
            </div>
          </div>
        </div>
      )}

      {/* Main Table and Ledger Controls */}
      <div className="table-wrapper">
        <div className="table-controls">
          <div style={{ position: "relative", flexGrow: 1, maxWidth: "320px" }}>
            <input
              type="text"
              className="cms-search-input"
              style={{ width: "100%", paddingLeft: "36px" }}
              placeholder={activeTab === "woods" ? "Search table records..." : "Search users..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search size={16} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
          </div>
          
          <Button 
            variant="outline-secondary" 
            onClick={activeTab === "woods" ? loadData : loadUsers} 
            style={{ fontSize: "0.85rem", display: "flex", alignItems: "center", gap: "6px" }}
            disabled={activeTab === "woods" ? loading : loadingUsers}
          >
            {(activeTab === "woods" ? loading : loadingUsers) ? <Loader2 size={14} className="animate-spin" /> : null}
            Refresh {activeTab === "woods" ? "API Data" : "Users"}
          </Button>
        </div>

        {/* Dynamic loading spinner */}
        {(activeTab === "woods" ? loading : loadingUsers) ? (
          <div style={{ textAlign: "center", padding: "80px 20px" }}>
            <Loader2 size={36} className="animate-spin" style={{ color: "var(--wood-primary)", margin: "0 auto 16px" }} />
            <p style={{ color: "var(--text-muted)" }}>
              {activeTab === "woods" ? "Synchronizing Ledger logs from Render api..." : "Synchronizing Staff accounts from database..."}
            </p>
          </div>
        ) : activeTab === "woods" ? (
          <div className="table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Classification</th>
                  <th>Origin</th>
                  <th>Color Profile</th>
                  <th>Avg. Density</th>
                  <th>Price / CFT</th>
                  <th>Ledger Status</th>
                  <th style={{ textAlign: "center" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.length > 0 ? (
                  filteredData.map((item) => (
                    <tr key={item._id || item.id}>
                      <td style={{ fontWeight: "700" }}>{item.name}</td>
                      <td>
                        <span style={{ 
                          textTransform: "uppercase", 
                          fontSize: "0.75rem", 
                          fontWeight: 800,
                          color: item.type === "softwood" ? "var(--wood-accent)" : "var(--wood-secondary)" 
                        }}>
                          {item.type || "hardwood"}
                        </span>
                      </td>
                      <td>{item.origin || "India"}</td>
                      <td>
                        <span className="color-badge">
                          <span 
                            style={{ 
                              width: "12px", 
                              height: "12px", 
                              borderRadius: "50%", 
                              border: "1px solid rgba(0,0,0,0.1)",
                              backgroundColor: resolveColorHex(item.color) 
                            }}
                          ></span>
                          {item.color || "Natural"}
                        </span>
                      </td>
                      <td>{item.density ? `${item.density} kg/m³` : "N/A"}</td>
                      <td style={{ fontWeight: 700, color: "var(--wood-primary)" }}>
                        ₹{(Number(item.pricePerUnit) || 0).toLocaleString()}
                      </td>
                      <td>
                        <span className={`availability-badge ${item.available !== false ? "instock" : "outofstock"}`}>
                          {item.available !== false ? "In Stock" : "Archived"}
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons" style={{ justifyContent: "center" }}>
                          <button className="edit-btn" onClick={() => handleOpenEdit(item)}>
                            <Pencil size={14} /> Edit
                          </button>
                          <button className="delete-btn" onClick={() => handleOpenDelete(item._id)}>
                            <Trash2 size={14} /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8" style={{ textAlign: "center", padding: "40px", fontStyle: "italic", color: "var(--text-muted)" }}>
                      No timber entries match your search criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Joined Date</th>
                  <th style={{ textAlign: "center" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((user) => (
                    <tr key={user._id}>
                      <td style={{ fontWeight: "700" }}>{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        <span style={{ 
                          textTransform: "uppercase", 
                          fontSize: "0.75rem", 
                          fontWeight: 800,
                          color: user.role === "admin" ? "var(--wood-accent)" : "var(--wood-secondary)" 
                        }}>
                          {user.role}
                        </span>
                      </td>
                      <td>{user.createdAt ? new Date(user.createdAt).toLocaleDateString("en-IN", {
                        year: 'numeric', month: 'long', day: 'numeric'
                      }) : "N/A"}</td>
                      <td>
                        <div className="action-buttons" style={{ justifyContent: "center" }}>
                          <button 
                            className="delete-btn" 
                            onClick={() => handleDeleteUser(user._id)}
                            disabled={user.email === localStorage.getItem("userEmail")}
                          >
                            <Trash2 size={14} /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" style={{ textAlign: "center", padding: "40px", fontStyle: "italic", color: "var(--text-muted)" }}>
                      No user accounts found matching your search criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ==============================================
          ADD WOOD MODAL
          ============================================== */}
      <Modal show={showAdd} onHide={() => setShowAdd(false)} size="lg">
        <form onSubmit={handleAddSubmit}>
          <Modal.Header closeButton>
            <Modal.Title>Add Wood to Inventory</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
              <div>
                <label>Timber Name *</label>
                <input 
                  type="text" 
                  value={formData.name} 
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
                  placeholder="e.g. Burmese Teak"
                  required 
                />
              </div>
              <div>
                <label>Classification</label>
                <select 
                  value={formData.type} 
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                >
                  <option value="hardwood">Hardwood</option>
                  <option value="softwood">Softwood</option>
                  <option value="engineered">Engineered</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginTop: "10px" }}>
              <div>
                <label>Country of Origin</label>
                <input 
                  type="text" 
                  value={formData.origin} 
                  onChange={(e) => setFormData({ ...formData, origin: e.target.value })} 
                  placeholder="e.g. Kerala, India"
                />
              </div>
              <div>
                <label>Color Profile Description</label>
                <input 
                  type="text" 
                  value={formData.color} 
                  onChange={(e) => setFormData({ ...formData, color: e.target.value })} 
                  placeholder="e.g. Golden Brown, Dark Red"
                />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginTop: "10px" }}>
              <div>
                <label>Avg Dry Density (kg/m³)</label>
                <input 
                  type="number" 
                  value={formData.density} 
                  onChange={(e) => setFormData({ ...formData, density: e.target.value })} 
                  placeholder="e.g. 660"
                />
              </div>
              <div>
                <label>Selling Price / CFT (₹) *</label>
                <input 
                  type="number" 
                  value={formData.pricePerUnit} 
                  onChange={(e) => setFormData({ ...formData, pricePerUnit: e.target.value })} 
                  placeholder="e.g. 3200"
                  required 
                />
              </div>
            </div>

            <div style={{ marginTop: "10px" }}>
              <label>Available for Order Booking</label>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", height: "46px" }}>
                <input 
                  type="checkbox" 
                  id="add-available"
                  checked={formData.available} 
                  onChange={(e) => setFormData({ ...formData, available: e.target.checked })} 
                  style={{ width: "20px", height: "20px", margin: 0, cursor: "pointer" }}
                />
                <label htmlFor="add-available" style={{ margin: 0, fontWeight: "normal", cursor: "pointer" }}>
                  Flag as in-stock and publish to catalog details.
                </label>
              </div>
            </div>

            <div style={{ marginTop: "10px" }}>
              <label>Description & Technical Grading Notes</label>
              <textarea 
                rows="4" 
                value={formData.description} 
                onChange={(e) => setFormData({ ...formData, description: e.target.value })} 
                placeholder="Details about grain, sustainability certifications, oil contents, etc."
              ></textarea>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowAdd(false)}>Cancel</Button>
            <Button variant="primary" type="submit" disabled={saving}>
              {saving ? "Saving changes..." : "Publish Species"}
            </Button>
          </Modal.Footer>
        </form>
      </Modal>

      {/* ==============================================
          EDIT WOOD MODAL
          ============================================== */}
      <Modal show={showEdit} onHide={() => setShowEdit(false)} size="lg">
        <form onSubmit={handleEditSubmit}>
          <Modal.Header closeButton>
            <Modal.Title>Edit Timber Species</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
              <div>
                <label>Timber Name *</label>
                <input 
                  type="text" 
                  value={formData.name} 
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
                  required 
                />
              </div>
              <div>
                <label>Classification</label>
                <select 
                  value={formData.type} 
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                >
                  <option value="hardwood">Hardwood</option>
                  <option value="softwood">Softwood</option>
                  <option value="engineered">Engineered</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginTop: "10px" }}>
              <div>
                <label>Country of Origin</label>
                <input 
                  type="text" 
                  value={formData.origin} 
                  onChange={(e) => setFormData({ ...formData, origin: e.target.value })} 
                />
              </div>
              <div>
                <label>Color Profile Description</label>
                <input 
                  type="text" 
                  value={formData.color} 
                  onChange={(e) => setFormData({ ...formData, color: e.target.value })} 
                />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginTop: "10px" }}>
              <div>
                <label>Avg Dry Density (kg/m³)</label>
                <input 
                  type="number" 
                  value={formData.density} 
                  onChange={(e) => setFormData({ ...formData, density: e.target.value })} 
                />
              </div>
              <div>
                <label>Selling Price / CFT (₹) *</label>
                <input 
                  type="number" 
                  value={formData.pricePerUnit} 
                  onChange={(e) => setFormData({ ...formData, pricePerUnit: e.target.value })} 
                  required 
                />
              </div>
            </div>

            <div style={{ marginTop: "10px" }}>
              <label>Available for Order Booking</label>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", height: "46px" }}>
                <input 
                  type="checkbox" 
                  id="edit-available"
                  checked={formData.available} 
                  onChange={(e) => setFormData({ ...formData, available: e.target.checked })} 
                  style={{ width: "20px", height: "20px", margin: 0, cursor: "pointer" }}
                />
                <label htmlFor="edit-available" style={{ margin: 0, fontWeight: "normal", cursor: "pointer" }}>
                  Flag as in-stock and publish to catalog details.
                </label>
              </div>
            </div>

            <div style={{ marginTop: "10px" }}>
              <label>Description & Technical Grading Notes</label>
              <textarea 
                rows="4" 
                value={formData.description} 
                onChange={(e) => setFormData({ ...formData, description: e.target.value })} 
              ></textarea>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowEdit(false)}>Cancel</Button>
            <Button variant="primary" type="submit" disabled={saving}>
              {saving ? "Saving changes..." : "Save Modifications"}
            </Button>
          </Modal.Footer>
        </form>
      </Modal>

      {/* ==============================================
          DELETE CONFIRM MODAL
          ============================================== */}
      <Modal show={showDelete} onHide={() => setShowDelete(false)}>
        <Modal.Header closeButton>
          <Modal.Title style={{ color: "#ef4444" }}>Confirm Species Deletion</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p style={{ margin: 0 }}>
            Are you sure you want to permanently delete this timber species from the ledger records?
          </p>
          <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginTop: "8px" }}>
            This action cannot be undone. In fallback mode, the local cache will be instantly pruned.
          </p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDelete(false)}>Cancel</Button>
          <Button variant="danger" onClick={handleDeleteConfirm} disabled={saving}>
            {saving ? "Processing deletion..." : "Confirm Delete"}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default CMS;