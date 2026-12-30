export default function WhatsAppButton() {
  return (
    <div className="fixed bottom-5 right-5 z-40 md:bottom-6 md:right-6 whatsapp-enter">
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 rounded-full bg-[#25D366]/80 whatsapp-pulse"
      />
      <a
        href="https://wa.me/918954919272?text=Hello%20Zurzzle%2C%20I%27d%20like%20to%20discuss%20a%20project."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Zurzzle on WhatsApp"
        title="Chat on WhatsApp"
        className="group grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.35)] transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_12px_30px_rgba(37,211,102,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366]"
      >
        <svg
          width="30"
          height="30"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110"
        >
          <path d="M12.04 2a9.8 9.8 0 0 0-8.48 14.72L2.3 22l5.42-1.42A9.83 9.83 0 1 0 12.04 2Zm5.74 13.98c-.25.7-1.44 1.34-2 1.43-.52.08-1.18.12-1.9-.12-.44-.14-1-.33-1.72-.65-3.03-1.31-5-4.36-5.15-4.56-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.82-.38h.59c.19.01.44-.07.69.53.25.59.86 2.09.93 2.24.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.39-.46.52-.15.15-.31.31-.13.61.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.48 1.53.31.15.49.13.67-.08.18-.2.77-.9.97-1.2.2-.3.41-.26.69-.16.28.1 1.77.84 2.08.99.31.15.51.23.59.36.08.13.08.74-.17 1.44Z" />
        </svg>
      </a>
    </div>
  );
}
