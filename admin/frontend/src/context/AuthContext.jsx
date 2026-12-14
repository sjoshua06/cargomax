import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { apiFetch } from "../lib/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState("");

  const syncSession = useCallback(async (session) => {
    if (!session) {
      setUser(null);
      setLocations([]);
      setLoading(false);
      return;
    }

    try {
      const [{ user: profile }, { locations: locList }] = await Promise.all([
        apiFetch("/api/me", { token: session.access_token }),
        apiFetch("/api/locations", { token: session.access_token }),
      ]);
      setUser(profile);
      setLocations(locList);
      setAuthError("");
    } catch (err) {
      setAuthError(err.message || "Unable to verify employee profile.");
      setUser(null);
      setLocations([]);
      await supabase.auth.signOut();
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (mounted) syncSession(data.session);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) syncSession(session);
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, [syncSession]);

  const signIn = useCallback(async (email, password) => {
    setAuthError("");
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error) {
      throw new Error(error.message);
    }
    await syncSession(data.session);
  }, [syncSession]);

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
    setUser(null);
    setLocations([]);
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, locations, loading, authError, signIn, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
