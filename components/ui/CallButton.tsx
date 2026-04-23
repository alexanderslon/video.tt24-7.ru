"use client";

import { useState, type ReactNode } from "react";
import { Button } from "./Button";
import { CallModal } from "./CallModal";

export function CallButton({
  children,
  variant = "primary",
  size = "md",
  className,
  systemInfo,
  modalTitle,
  modalSubtitle,
}: {
  children: ReactNode;
  variant?: "primary" | "ghost" | "outline" | "soft";
  size?: "md" | "lg";
  className?: string;
  systemInfo?: string;
  modalTitle?: string;
  modalSubtitle?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        variant={variant}
        size={size}
        className={className}
        onClick={() => setOpen(true)}
      >
        {children}
      </Button>
      <CallModal
        open={open}
        onClose={() => setOpen(false)}
        systemInfo={systemInfo}
        title={modalTitle}
        subtitle={modalSubtitle}
      />
    </>
  );
}
