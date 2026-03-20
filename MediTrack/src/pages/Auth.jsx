import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase";
import { useLanguage } from "../LanguageContext";
import "../styles/auth.css";

const googleProvider = new GoogleAuthProvider();

export default function Auth() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const saveSession = (user, extra = {}) => {
    localStorage.setItem("meditrack-session", JSON.stringify({
      fullName: user.displayName || extra.fullName || "User",
      email: user.email,
      phone: extra.phone || "",
      uid: user.uid,
    }));
  };

  const handleGoogleSignIn = async () => {
    setError("");
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      const userDoc = await getDoc(doc(db, "users", user.uid));
      if (!userDoc.exists()) {
        await setDoc(doc(db, "users", user.uid), {
          fullName: user.displayName,
          email: user.email,
          phone: "",
          createdAt: new Date().toISOString(),
        });
      }
      saveSession(user);
      navigate("/");
    } catch {
      setError("Google sign-in failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!form.email || !form.password) { setError("Please fill in all required fields."); return; }
    if (!isLogin && (!form.fullName || !form.phone)) { setError("Please fill in all required fields."); return; }
    setError("");
    setLoading(true);
    const timeout = setTimeout(() => {
      setLoading(false);
      setError("Request timed out. Check your internet connection.");
    }, 15000);
    try {
      if (isLogin) {
        const result = await signInWithEmailAndPassword(auth, form.email, form.password);
        clearTimeout(timeout);
        saveSession(result.user);
        navigate("/");
      } else {
        const result = await createUserWithEmailAndPassword(auth, form.email, form.password);
        await updateProfile(result.user, { displayName: form.fullName });
        await setDoc(doc(db, "users", result.user.uid), {
          fullName: form.fullName,
          email: form.email,
          phone: form.phone,
          createdAt: new Date().toISOString(),
        });
        clearTimeout(timeout);
        saveSession(result.user, { fullName: form.fullName, phone: form.phone });
        navigate("/");
      }
    } catch (err) {
      clearTimeout(timeout);
      if (err.code === "auth/email-already-in-use") setError("An account with this email already exists.");
      else if (err.code === "auth/user-not-found" || err.code === "auth/invalid-credential") setError("Incorrect email or password.");
      else if (err.code === "auth/wrong-password") setError("Incorrect password.");
      else if (err.code === "auth/weak-password") setError("Password must be at least 6 characters.");
      else if (err.code === "auth/network-request-failed") setError("No internet connection.");
      else setError(`Something went wrong: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <span className="brand-icon">+</span>
          <span className="brand-name">Medi<strong>Track</strong></span>
        </div>

        <h2>{isLogin ? t.welcomeBack : t.createAccount}</h2>
        <p className="auth-sub">{isLogin ? t.loginSub : t.signupSub}</p>

        <div className="auth-toggle">
          <button className={isLogin ? "toggle-btn active" : "toggle-btn"} onClick={() => { setIsLogin(true); setError(""); }}>{t.login}</button>
          <button className={!isLogin ? "toggle-btn active" : "toggle-btn"} onClick={() => { setIsLogin(false); setError(""); }}>{t.signup}</button>
        </div>

        {error && <p className="auth-error">{error}</p>}

        <button className="google-btn" onClick={handleGoogleSignIn} disabled={loading}>
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" width="18" height="18" />
          {t.continueGoogle}
        </button>

        <div className="auth-divider"><span>{t.or}</span></div>

        <div className="auth-form">
          {!isLogin && (
            <>
              <div className="form-group">
                <label>{t.fullName}</label>
                <input type="text" name="fullName" placeholder="e.g. Lesedi Moyo" value={form.fullName} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>{t.phone}</label>
                <input type="tel" name="phone" placeholder="+267 71 234 567" value={form.phone} onChange={handleChange} />
              </div>
            </>
          )}
          <div className="form-group">
            <label>{t.email}</label>
            <input type="email" name="email" placeholder="you@example.com" value={form.email} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>{t.password}</label>
            <input type="password" name="password" placeholder="••••••••" value={form.password} onChange={handleChange} />
          </div>
          <button className="auth-submit-btn" onClick={handleSubmit} disabled={loading}>
            {loading ? t.pleaseWait : isLogin ? t.login : t.createAccount}
          </button>
        </div>

        <p className="auth-footer">
          {isLogin ? t.noAccount : t.hasAccount}{" "}
          <span onClick={() => { setIsLogin(!isLogin); setError(""); }}>
            {isLogin ? t.signup : t.login}
          </span>
        </p>
      </div>
    </div>
  );
}