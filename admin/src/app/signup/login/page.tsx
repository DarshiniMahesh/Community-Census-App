"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { IC } from "@/components/Icons";

export default function LoginPage() {
  const router = useRouter();
  const [contact, setContact] = useState("");
  const [pwd, setPwd] = useState("");
  const [err, setErr] = useState("");

  const login = () => {
    if (contact === "admin@census.gov" && pwd === "admin123") {
      router.push("/dashboard");
    } else {
      setErr("Invalid credentials");
      setTimeout(() => setErr(""), 3000);
    }
  };

  return (
    <div className="auth-wrap">
      <div className="auth-bg" style={{ width: 700, height: 700, top: -320, right: -160 }} />
      <div className="auth-bg" style={{ width: 400, height: 400, bottom: -110, left: -110 }} />
      <div className="auth-card">
        <div className="auth-logo">
          <div className="auth-logo-mark">{IC.building}</div>
          <div><div className="auth-logo-text">Census Management System</div></div>
        </div>
        <div className="auth-title">Administrator Login</div>
        <div className="auth-subtitle">Secure access for authorised administrators only</div>
        {err && <div className="alert alert-error">{err}</div>}
        <div className="form-group">
          <label className="form-label">Email Address or Phone Number</label>
          <input className="form-input" type="text" placeholder="Enter email or phone number"
            value={contact} onChange={e => setContact(e.target.value)}
            onKeyDown={e => e.key === "Enter" && login()} />
        </div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <input className="form-input" type="password" placeholder="Enter your password"
            value={pwd} onChange={e => setPwd(e.target.value)}
            onKeyDown={e => e.key === "Enter" && login()} />
        </div>
        <button className="btn btn-primary btn-full"
          style={{ marginBottom: 14, padding: "14px 20px", fontSize: 15, letterSpacing: "0.03em" }}
          onClick={login}>Login</button>
        <div style={{ textAlign: "center", fontSize: 13, color: "var(--gray-400)" }}>
          Forgot password?{" "}
          <button className="auth-link" onClick={() => router.push("/signup/forgot-password")}>Reset via OTP</button>
        </div>
      </div>
    </div>
  );
}
