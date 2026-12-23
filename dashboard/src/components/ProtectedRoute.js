import { useEffect, useState } from "react";
import axios from "axios";
import { API, FRONTEND_URL } from "../config";

function ProtectedRoute({ children }) {
  const [ok, setOk] = useState(false);

  useEffect(() => {
    axios
      .get(`${API}/auth/me`, { withCredentials: true })
      .then(() => setOk(true))
      .catch(() => {
        window.location.href = `${FRONTEND_URL}/signup`;
      });
  }, []);

  return ok ? children : <p>Loading...</p>;
}

export default ProtectedRoute;