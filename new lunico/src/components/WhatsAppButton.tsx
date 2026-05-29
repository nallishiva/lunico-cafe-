import { motion } from "framer-motion";
import { whatsappLink } from "@/lib/whatsapp";

export function WhatsAppButton() {
  return (
    <motion.a
      href={whatsappLink("Hi L'unico Cafe, I would like to reserve a table.")}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--whatsapp)] text-white animate-pulse-glow sm:h-16 sm:w-16"
    >
      <svg viewBox="0 0 32 32" className="h-7 w-7 sm:h-8 sm:w-8" fill="currentColor" aria-hidden>
        <path d="M16.003 3C9.374 3 4 8.373 4 14.997c0 2.39.713 4.61 1.93 6.477L4 29l7.7-1.88a11.96 11.96 0 0 0 4.298.793h.005C22.63 27.913 28 22.54 28 15.916 28 8.488 22.63 3 16.003 3zm0 22.06h-.004a9.93 9.93 0 0 1-5.06-1.387l-.363-.215-4.57 1.118 1.144-4.453-.236-.378a9.92 9.92 0 0 1-1.522-5.29c0-5.474 4.456-9.927 9.935-9.927 2.653 0 5.146 1.034 7.022 2.91a9.85 9.85 0 0 1 2.91 7.022c-.002 5.475-4.458 9.6-9.256 9.6zm5.434-7.43c-.298-.149-1.762-.87-2.036-.97-.273-.099-.471-.149-.67.149-.198.297-.768.97-.942 1.17-.173.198-.347.223-.645.074-.297-.149-1.257-.464-2.395-1.48-.886-.79-1.484-1.766-1.658-2.064-.173-.297-.018-.458.131-.606.135-.134.298-.347.447-.52.149-.174.198-.298.297-.496.099-.198.05-.372-.025-.52-.074-.15-.67-1.616-.917-2.213-.242-.582-.488-.504-.67-.513l-.571-.01a1.1 1.1 0 0 0-.793.372c-.273.297-1.04 1.017-1.04 2.48s1.066 2.876 1.215 3.075c.149.198 2.097 3.202 5.084 4.49.71.306 1.265.488 1.697.625.713.227 1.362.195 1.875.118.572-.085 1.762-.72 2.012-1.413.247-.694.247-1.29.173-1.413-.074-.124-.273-.198-.57-.347z"/>
      </svg>
    </motion.a>
  );
}
