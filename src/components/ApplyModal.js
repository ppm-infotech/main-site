import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
} from "firebase/auth";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";
import { toast } from "react-toastify";
import { auth, db } from "../firebase/config"; // <-- match your real file name

const emptyForm = { name: "", email: "", qualification: "", mobile: "" };

function ApplyModal({ show, onClose }) {
    const [mode, setMode] = useState("register"); // "register" | "login"
    const [form, setForm] = useState(emptyForm);
    const [submitting, setSubmitting] = useState(false);
    const navigate = useNavigate();

    if (!show) return null;

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const switchMode = (m) => {
        setMode(m);
        setForm(emptyForm);
    };

    const validate = () => {
        const email = form.email.trim();
        const mobile = form.mobile.trim();
        if (!/^\S+@\S+\.\S+$/.test(email)) return "Enter a valid email address.";
        if (!/^[0-9]{10}$/.test(mobile)) return "Mobile number must be exactly 10 digits.";
        if (mode === "register") {
            if (form.name.trim().length < 2) return "Enter your full name.";
            if (!form.qualification.trim()) return "Enter your last qualification.";
        }
        return null;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (submitting) return;

        const error = validate();
        if (error) return toast.error(error);

        const email = form.email.trim().toLowerCase();
        const mobile = form.mobile.trim();
        setSubmitting(true);

        try {
            if (mode === "register") {
                const cred = await createUserWithEmailAndPassword(auth, email, mobile);
                await setDoc(doc(db, "applicants", cred.user.uid), {
                    name: form.name.trim(),
                    email,
                    qualification: form.qualification.trim(),
                    mobile,
                    createdAt: serverTimestamp(),
                });
                toast.success("Registration successful!");
            } else {
                const cred = await signInWithEmailAndPassword(auth, email, mobile);
                // Make sure this account is a registered applicant
                const snap = await getDoc(doc(db, "applicants", cred.user.uid));
                if (!snap.exists()) {
                    await signOut(auth);
                    throw { code: "app/not-applicant" };
                }
                toast.success("Login successful!");
            }

            setForm(emptyForm);
            onClose();
            navigate("/apply-job/register");
        } catch (err) {
            const messages = {
                "auth/email-already-in-use": "This email is already registered. Please log in.",
                "auth/invalid-credential": "Email or mobile number is incorrect.",
                "auth/user-not-found": "Email or mobile number is incorrect.",
                "auth/wrong-password": "Email or mobile number is incorrect.",
                "auth/too-many-requests": "Too many attempts. Please try again later.",
                "auth/network-request-failed": "Network error. Check your connection.",
                "app/not-applicant": "No applicant account found. Please register first.",
            };
            toast.error(messages[err.code] || "Something went wrong. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <>
            <div className="modal-backdrop fade show" onClick={onClose}></div>
            <div className="modal fade show d-block" tabIndex="-1" role="dialog">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">
                                {mode === "register" ? "Registration" : "Login"}
                            </h5>
                            <button type="button" className="btn-close" onClick={onClose}></button>
                        </div>

                        <form onSubmit={handleSubmit} noValidate>
                            <div className="modal-body">
                                {mode === "register" && (
                                    <>
                                        <div className="mb-3">
                                            <label className="form-label">Name</label>
                                            <input
                                                type="text" name="name" className="form-control"
                                                value={form.name} onChange={handleChange}
                                                maxLength={100} autoComplete="name"
                                            />
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label">Last Qualification</label>
                                            <input
                                                type="text" name="qualification" className="form-control"
                                                value={form.qualification} onChange={handleChange}
                                                maxLength={100}
                                            />
                                        </div>
                                    </>
                                )}

                                <div className="mb-3">
                                    <label className="form-label">Email</label>
                                    <input
                                        type="email" name="email" className="form-control"
                                        value={form.email} onChange={handleChange}
                                        autoComplete="email"
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Mobile Number{mode === "login" && " (used as password)"}
                                    </label>
                                    <input
                                        type="tel" name="mobile" className="form-control"
                                        value={form.mobile} onChange={handleChange}
                                        maxLength={10} inputMode="numeric"
                                    />
                                </div>
                            </div>

                            <div className="modal-footer d-block">
                                <button type="submit" className="btn btn-primary w-100" disabled={submitting}>
                                    {submitting ? "Please wait..." : mode === "register" ? "Register" : "Login"}
                                </button>

                                <p className="text-center mt-3 mb-0">
                                    {mode === "register" ? (
                                        <>Already registered?{" "}
                                            <button type="button" className="btn btn-link p-0 align-baseline"
                                                onClick={() => switchMode("login")}>Login</button>
                                        </>
                                    ) : (
                                        <>New here?{" "}
                                            <button type="button" className="btn btn-link p-0 align-baseline"
                                                onClick={() => switchMode("register")}>Register</button>
                                        </>
                                    )}
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}

export default ApplyModal;