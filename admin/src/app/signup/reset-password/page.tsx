"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { IC } from "@/components/Icons";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [newPwd, setNewPwd] = useState("");
  const [cPwd, setCPwd] = useState("");
  const mismatch = !!newPwd && !!cPwd && newPwd !== cPwd;
  const tooShort  = !!newPwd && newPwd.length < 8;

  return (
    <div className="auth-wrap">
      <div className="auth-bg" style={{ width: 500, height: 500, top: -150, right: -80 }} />
      <div className="auth-card">
        <div className="auth-logo">
          <div className="auth-logo-mark" style={{ background: "var(--green)" }}>{IC.key}</div>
          <div><div className="auth-logo-text">Reset Password</div></div>
        </div>
        <div className="auth-title">New Password</div>
        <div className="auth-subtitle">Choose a strong password for your account</div>
        {mismatch && <div className="alert alert-error">Passwords do not match</div>}
        {tooShort  && <div className="alert alert-warning">Minimum 8 characters</div>}
        <div className="form-group">
          <label className="form-label">New Password</label>
          <input className="form-input" type="password" placeholder="Minimum 8 characters" value={newPwd} onChange={e => setNewPwd(e.target.value)} />
        </div>
        <div className="form-group">
          <label className="form-label">Confirm Password</label>
          <input className="form-input" type="password" placeholder="Re-enter new password" value={cPwd} onChange={e => setCPwd(e.target.value)} />
        </div>
        <button className="btn btn-success btn-full"
          onClick={() => { if (newPwd === cPwd && newPwd.length >= 8) router.push("/signup/login"); }}
          disabled={mismatch || tooShort || !newPwd}>
          Reset Password
        </button>
      </div>
    </div>
  );
}
