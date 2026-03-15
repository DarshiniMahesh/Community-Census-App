"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { IC } from "@/components/Icons";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [cType, setCType] = useState<"email" | "phone">("email");
  const [contact, setContact] = useState("");

  const send = () => {
    if (contact) {
      sessionStorage.setItem("otp_contact", contact);
      router.push("/signup/otp");
    }
  };

  return (
    <div className="auth-wrap">
      <div className="auth-bg" style={{ width: 600, height: 600, top: -220, right: -110 }} />
      <div className="auth-card">
        <div className="auth-logo">
          <div className="auth-logo-mark">{IC.shield}</div>
          <div><div className="auth-logo-text">Password Recovery</div></div>
        </div>
        <div className="auth-title">Forgot Password</div>
        <div className="auth-subtitle">Verify your identity to reset your password</div>
        <div className="ct-row">
          {(["email", "phone"] as const).map(t => (
            <div key={t} className={} onClick={() => setCType(t)}>
              {t === "email" ? "Email Address" : "Mobile Number"}
            </div>
          ))}
        </div>
        <div className="form-group">
          <label className="form-label">{cType === "email" ? "Registered Email" : "Registered Phone"}</label>
          <input className="form-input" type={cType === "email" ? "email" : "tel"}
            placeholder={cType === "email" ? "admin@census.gov" : "+91 XXXXX XXXXX"}
            value={contact} onChange={e => setContact(e.target.value)} />
        </div>
        <button className="btn btn-primary btn-full" style={{ marginBottom: 10 }} onClick={send} disabled={!contact}>Send OTP</button>
        <button className="btn btn-secondary btn-full" onClick={() => router.push("/signup/login")}>Back to Login</button>
      </div>
    </div>
  );
}
