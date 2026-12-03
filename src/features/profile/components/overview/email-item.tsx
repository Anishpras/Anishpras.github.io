import { MailIcon } from "lucide-react";

import { decodeEmail } from "@/utils/string";

import { IntroItem } from "./intro-item";

/** Rendered in plain HTML so visitors, crawlers and AI assistants can reach it. */
export function EmailItem({ email }: { email: string }) {
  const emailDecoded = decodeEmail(email);

  return (
    <IntroItem
      icon={MailIcon}
      content={emailDecoded}
      href={`mailto:${emailDecoded}`}
    />
  );
}
