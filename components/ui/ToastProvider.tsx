"use client";

import { Toaster } from "react-hot-toast";

export default function ToastProvider() {
  return (
    <Toaster
      position="top-center"
      toastOptions={{
        duration: 4000,
        style: {
          background: "#071728",
          color: "#fff",
          fontSize: "14px",
        },
        success: { iconTheme: { primary: "#006BEA", secondary: "#fff" } },
      }}
    />
  );
}
