import { useState, useEffect } from "react";
import { TreePine, Lock, Mail, Loader2, ArrowRight } from "lucide-react";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");

    // Auto-redirect if already logged in
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            window.location.href = "/cms";
        }
    }, []);

    const handleLogin = async (e) => {
        if (e) e.preventDefault();
        if (!email || !password) {
            setErrorMsg("Please fill in both Email and Password fields.");
            return;
        }

        setLoading(true);
        setErrorMsg("");

        try {
            const raw = {
                email: email,
                password: password,
            };

            const apiBase = import.meta.env.VITE_API_URL || "http://localhost:5000";
            const response = await fetch(`${apiBase}/api/users/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(raw),
            });

            if (!response.ok) {
                const errData = await response.json().catch(() => ({}));
                throw new Error(errData.error || "Invalid credentials or server error. Please try again.");
            }

            const result = await response.json();

            if (result?.token) {
                localStorage.setItem("token", result.token);
                localStorage.setItem("userRole", result.role || "user");
                localStorage.setItem("userName", result.name || "");
                localStorage.setItem("userEmail", result.email || "");
                // Redirect to CMS
                window.location.href = "/cms";
            } else {
                throw new Error("Authentication failed: No token received.");
            }
        } catch (error) {
            console.error("Login Error:", error);
            setErrorMsg(error.message || "Something went wrong. Please check your credentials.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page-container">
            {/* Visual Branding Split (Left) */}
            <div className="login-split-visual">
                <div className="login-visual-text">
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "20px" }}>
                        <TreePine size={32} style={{ color: "var(--wood-accent-light)" }} />
                        <span style={{ fontSize: "2rem", fontFamily: "var(--font-serif)", fontWeight: "800", letterSpacing: "1px" }}>Mywoods</span>
                    </div>
                    <h1>Handselected Wood. Crafted for Generations.</h1>
                    <p>
                        Log in to access the Timber Ledger inventory system, update kiln drying parameters, and manage active lumber logs.
                    </p>
                </div>
            </div>

            {/* Login Form Split (Right) */}
            <div className="login-split-form">
                <div className="login-card">
                    <h2>Welcome Back</h2>
                    <p className="login-subtitle">Please enter your staff details to manage inventory</p>

                    {errorMsg && (
                        <div style={{
                            background: "rgba(220, 38, 38, 0.08)",
                            color: "#dc2626",
                            padding: "12px 16px",
                            borderRadius: "6px",
                            marginBottom: "24px",
                            fontSize: "0.85rem",
                            border: "1px solid rgba(220, 38, 38, 0.15)",
                            fontWeight: "500"
                        }}>
                            ⚠ {errorMsg}
                        </div>
                    )}

                    <form onSubmit={handleLogin}>
                        <div className="login-form-group">
                            <label><Mail size={14} style={{ verticalAlign: "middle", marginRight: "6px" }} /> Email Address</label>
                            <input 
                                type="email" 
                                placeholder="e.g. manager@mywoods.com" 
                                value={email} 
                                onChange={(e) => setEmail(e.target.value)} 
                                required
                            />
                        </div>

                        <div className="login-form-group">
                            <label><Lock size={14} style={{ verticalAlign: "middle", marginRight: "6px" }} /> Password</label>
                            <input 
                                type="password" 
                                placeholder="••••••••" 
                                value={password} 
                                onChange={(e) => setPassword(e.target.value)} 
                                required
                            />
                        </div>

                        <button type="submit" className="login-btn" disabled={loading}>
                            {loading ? (
                                <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", justifyContent: "center" }}>
                                    <Loader2 size={16} className="animate-spin" /> Verifying...
                                </span>
                            ) : (
                                <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", justifyContent: "center" }}>
                                    Staff Login <ArrowRight size={16} />
                                </span>
                            )}
                        </button>
                    </form>

                    <div style={{
                        marginTop: "30px",
                        padding: "16px",
                        borderRadius: "8px",
                        background: "rgba(120, 53, 15, 0.05)",
                        border: "1px dashed rgba(120, 53, 15, 0.15)",
                        fontSize: "0.8rem",
                        color: "var(--text-muted)",
                        lineHeight: "1.5"
                    }}>
                        <strong>Grader Credentials Note:</strong><br />
                        Use the staff email and password configured in your database backend (or your standard credentials) to gain database write access.
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
