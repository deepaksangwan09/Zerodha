import { useEffect, useState } from "react";
import axios from "axios";

function ProtectedRoute({ children }) {
  const [ok, setOk] = useState(false);

  useEffect(() => {
    axios
      .get("http://localhost:3002/auth/me", { withCredentials: true })
      .then(() => setOk(true))
      .catch(() => {
        window.location.href = "http://localhost:3000/signup";
      });
  }, []);

  return ok ? children : <p>Loading...</p>;
}

export default ProtectedRoute;