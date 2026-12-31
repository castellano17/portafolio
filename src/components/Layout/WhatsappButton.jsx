import React from "react";
import { IconBrandWhatsapp } from "@tabler/icons-react";
import { getWhatsappUrl } from "../../util/links";

const WhatsappButton = ({ translations }) => (
  <a
    href={getWhatsappUrl(translations.contact.whatsappMessage)}
    target="_blank"
    rel="noreferrer"
    aria-label={translations.contact.whatsappLabel}
    title={translations.contact.whatsappLabel}
    className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-cyan-500 text-black flex items-center justify-center shadow-lg hover:bg-cyan-400 transition-colors"
  >
    <IconBrandWhatsapp size={26} />
  </a>
);

export default WhatsappButton;
