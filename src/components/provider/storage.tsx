"use client";

import {
  StorageData,
  createDefaultData,
  getStorageData,
  setStorageData,
} from "@/lib/utils";
import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useContext,
  useEffect,
  useState,
} from "react";

type StorageContextType = {
  content: StorageData;
  setContent: Dispatch<SetStateAction<StorageData>>;
};

const StorageContext = createContext<StorageContextType>({
  content: createDefaultData(),
  setContent: () => {},
});

export const useStorageContext = () => {
  const context = useContext(StorageContext);
  if (!context) {
    throw new Error("useStorageContext must be used inside StorageProvider");
  }
  return context;
};

type Props = {
  children: ReactNode;
};

export function StorageProvider({ children }: Props) {
  const [content, setContent] = useState<StorageData>(createDefaultData());
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const data = getStorageData();
    if (data) {
      setContent(data);
    }

    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    setStorageData(content);
  }, [content]);

  return (
    <StorageContext.Provider value={{ content, setContent }}>
      {children}
    </StorageContext.Provider>
  );
}
