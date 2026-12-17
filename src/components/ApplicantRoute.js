import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { useAuth } from "../context/AuthContext";
import { db } from "../firebase/config"; // <-- match your real file name

function ApplicantRoute({ children }) {
  const { user, loading } = useAuth();
  const [checking, setChecking] = useState(true);
  const [isApplicant, setIsApplicant] = useState(false);

  useEffect(() => {
    if (loading) return;
    if (!user) {
      setChecking(false);
      return;
    }

    let cancelled = false;
    setChecking(true);

    getDoc(doc(db, "applicants", user.uid))
      .then((snap) => {
        if (!cancelled) setIsApplicant(snap.exists());
      })
      .catch(() => {
        if (!cancelled) setIsApplicant(false);
      })
      .finally(() => {
        if (!cancelled) setChecking(false);
      });

    return () => {
      cancelled = true;
    };
  }, [user, loading]);

  if (loading || checking) return <div className="text-center py-5">Loading...</div>;
  if (!user || !isApplicant) return <Navigate to="/?register=1" replace />;

  return children;
}

export default ApplicantRoute;