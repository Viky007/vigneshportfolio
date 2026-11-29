"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { EnquiryModal } from "@/components/EnquiryModal";

interface EnquiryModalContextValue {
  openEnquiryModal: (preselectedService?: string) => void;
  closeEnquiryModal: () => void;
}

const EnquiryModalContext = createContext<EnquiryModalContextValue | null>(null);

export function EnquiryModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string>("");

  const openEnquiryModal = useCallback((service?: string) => {
    setPreselectedService(service ?? "");
    setIsOpen(true);
  }, []);

  const closeEnquiryModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <EnquiryModalContext.Provider
      value={{ openEnquiryModal, closeEnquiryModal }}
    >
      {children}
      <EnquiryModal
        isOpen={isOpen}
        onClose={closeEnquiryModal}
        defaultService={preselectedService}
      />
    </EnquiryModalContext.Provider>
  );
}

export function useEnquiryModal(): EnquiryModalContextValue {
  const ctx = useContext(EnquiryModalContext);
  if (!ctx) {
    throw new Error(
      "useEnquiryModal must be used inside an EnquiryModalProvider"
    );
  }
  return ctx;
}
