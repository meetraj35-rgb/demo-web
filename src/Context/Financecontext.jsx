import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { readStorage, STORAGE_KEYS } from "../Utils/Storage";
import { supabase } from "../Utils/Supabase";

const FinanceContext = createContext(null);

export function FinanceProvider({ children }) {
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [, setRevision] = useState(0);
  const refreshFinance = useCallback(() => setRevision(n => n + 1), []);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setAuthLoading(false);
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const listener = event => {
      if (event.key === null || event.key === STORAGE_KEYS.transactions) refreshFinance();
    };
    window.addEventListener("storage", listener);
    return () => window.removeEventListener("storage", listener);
  }, [refreshFinance]);

  const user = session?.user;
  const currentUser = user ? {
    id: user.id,
    name: user.user_metadata?.name || user.email,
    email: user.email
  } : null;

  const financeData = (() => {
    try {
      const all = readStorage(STORAGE_KEYS.transactions, []);
      if (!Array.isArray(all)) throw new Error("Invalid records");
      return { transactions: user ? all.filter(t => t?.userId === user.id) : [], storageError: "" };
    } catch {
      return { transactions: [], storageError: "Could not read saved demo data." };
    }
  })();

  return (
    <FinanceContext.Provider value={{ currentUser, authLoading, ...financeData, refreshFinance }}>
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  const value = useContext(FinanceContext);
  if (!value) throw new Error("useFinance requires FinanceProvider.");
  return value;
}
