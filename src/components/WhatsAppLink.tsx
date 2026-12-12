import type { ReactNode } from "react";
import { WHATSAPP_URL } from "@/lib/whatsapp";

type WhatsAppLinkProps = {
  children: ReactNode;
  className?: string;
  magnetic?: boolean;
};

export function WhatsAppLink({
  children,
  className,
  magnetic = false,
}: WhatsAppLinkProps) {
  return (
    <a
      className={className}
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      data-magnetic={magnetic ? "true" : undefined}
    >
      {children}
    </a>
  );
}
