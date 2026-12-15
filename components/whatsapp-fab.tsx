

const message = encodeURIComponent("Hello Brar Buffet & Dhaba, I would like to know more about your buffet and dining options.");

export default function WhatsAppFab() {
  return (
    <a
      className="whatsapp-fab"
      href={`https://wa.me/919876512117?text=${message}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Brar Buffet & Dhaba on WhatsApp"
      title="WhatsApp"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35zM12.04 2a9.94 9.94 0 0 0-8.62 14.9L2 22l5.23-1.37A9.96 9.96 0 1 0 12.04 2zm0 18.24a8.27 8.27 0 0 1-4.22-1.15l-.3-.18-3.1.81.83-3.02-.2-.31a8.28 8.28 0 1 1 6.99 3.85z"/></svg>
    </a>
  );
}
