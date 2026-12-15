import {
  createContext,
  useContext,
  useCallback,
  useState,
  useEffect,
} from "react";
import { readResponse, friendlyError } from "../api";

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [profile, setProfile] = useState(null);
  const [catalog, setCatalog] = useState({
    items: [],
    pending: true,
    error: "",
  });
  const [version, setVersion] = useState(0);
  const authorizationToken = `Bearer ${token}`;

  const logoutUser = useCallback(() => {
    localStorage.removeItem("token");
    setProfile(null);
    setToken(null);
  }, []);

  function storeTokenInLocalStorage(value) {
    if (!value)
      throw new Error("Could not start a session. Please sign in again.");
    localStorage.setItem("token", value);
    setToken(value);
  }

  useEffect(() => {
    if (!token) return;
    const controller = new AbortController();
    async function loadProfile() {
      try {
        const response = await fetch(
          "https://ed-backend-r5j2.onrender.com/api/auth/user",
          {
            method: "GET",
            headers: { Authorization: authorizationToken },
            signal: controller.signal,
          },
        );
        if (response.status === 401 && !controller.signal.aborted)
          return logoutUser();
        const data = await readResponse(response);
        if (!data.userData) throw new Error("Profile unavailable.");
        if (!controller.signal.aborted)
          setProfile({ token, user: data.userData });
      } catch (error) {
        if (!controller.signal.aborted)
          setProfile({ token, error: friendlyError(error) });
      }
    }
    loadProfile();
    return () => controller.abort();
  }, [token, authorizationToken, logoutUser]);

  useEffect(() => {
    const controller = new AbortController();
    async function loadCatalog() {
      try {
        const response = await fetch(
          "https://ed-backend-r5j2.onrender.com/api/auth/service",
          { signal: controller.signal },
        );
        const data =
          response.status === 404
            ? { services: [] }
            : await readResponse(response);
        if (!Array.isArray(data.services))
          throw new Error("Could not read the service list.");
        if (!controller.signal.aborted)
          setCatalog({
            items: data.services.filter((item) => item?.service),
            pending: false,
            error: "",
          });
      } catch (error) {
        if (!controller.signal.aborted)
          setCatalog({
            items: [],
            pending: false,
            error: friendlyError(error),
          });
      }
    }
    loadCatalog();
    return () => controller.abort();
  }, [version]);

  function retryServices() {
    setCatalog({ items: [], pending: true, error: "" });
    setVersion((v) => v + 1);
  }

  const current = token && profile?.token === token ? profile : null;
  return (
    <AuthContext.Provider
      value={{
        token,
        storeTokenInLocalStorage,
        logoutUser,
        authorizationToken,
        user: current?.user,
        profileError: current?.error,
        loadingUser: Boolean(token && !current),
        services: catalog.items,
        serviceError: catalog.error,
        loadingServices: catalog.pending,
        retryServices,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext);
}
