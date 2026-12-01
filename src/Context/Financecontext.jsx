import React, { createContext, useContext, useEffect, useState } from "react";
import { readStorage, STORAGE_KEYS } from "../Utils/Storage";

const FinanceContext = createContext(null);

function readFinanceData() {
  try {
    const currentUser = readStorage(STORAGE_KEYS.currentUser, null);
    const allTransactions = readStorage(STORAGE_KEYS.transactions, []);

    if (!Array.isArray(allTransactions)) {
      throw new Error("Expected an array of transactions.");
    }

    const hasValidUser =
      currentUser !== null &&
      typeof currentUser === "object" &&
      ((typeof currentUser.id === "string" && currentUser.id.trim() !== "") ||
        Number.isFinite(currentUser.id));

    return {
      currentUser: hasValidUser ? currentUser : null,
      transactions: hasValidUser
        ? allTransactions.filter(
            (transaction) => transaction?.userId === currentUser.id
          )
        : [],
      storageError: "",
    };
  } catch {
    return {
      currentUser: null,
      transactions: [],
      storageError: "Wealthify could not read the saved demo data.",
    };
  }
}

export function FinanceProvider({ children }) {
  const [financeData, setFinanceData] = useState(readFinanceData);

  function refreshFinance() {
    setFinanceData(readFinanceData());
  }

  useEffect(() => {
    function handleStorage(event) {
      if (
        event.key === null ||
        event.key === STORAGE_KEYS.currentUser ||
        event.key === STORAGE_KEYS.transactions
      ) {
        setFinanceData(readFinanceData());
      }
    }

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  return (
    <FinanceContext.Provider value={{ ...financeData, refreshFinance }}>
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  const finance = useContext(FinanceContext);

  if (!finance) {
    throw new Error("useFinance must be used inside FinanceProvider.");
  }

  return finance;
}