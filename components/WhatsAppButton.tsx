'use client';

// ✏️  CHANGE THIS to your real WhatsApp number (digits only, with country code)
const WHATSAPP_NUMBER = '923062012125';
const WHATSAPP_MESSAGE = 'Hello! I would like to book an appointment at Lohana Skin Care Clinic.';

export default function WhatsAppButton() {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      style={{
        position: 'fixed',
        bottom: '28px',
        right: '28px',
        zIndex: 9999,
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        background: '#25D366',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 6px 24px rgba(37,211,102,0.45)',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1.1)';
        (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 8px 32px rgba(37,211,102,0.6)';
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1)';
        (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 6px 24px rgba(37,211,102,0.45)';
      }}
    >
      {/* WhatsApp SVG icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        width="32"
        height="32"
        fill="white"
      >
        <path d="M16 3C9.373 3 4 8.373 4 15c0 2.385.668 4.61 1.832 6.5L4 29l7.75-1.813A11.94 11.94 0 0 0 16 28c6.627 0 12-5.373 12-12S22.627 3 16 3zm0 2c5.523 0 10 4.477 10 10s-4.477 10-10 10a9.93 9.93 0 0 1-5.063-1.375l-.363-.219-4.594 1.063 1.094-4.469-.25-.375A9.93 9.93 0 0 1 6 15c0-5.523 4.477-10 10-10zm-3.094 5c-.2 0-.52.075-.794.375C11.84 10.675 11 11.7 11 13.125c0 1.45 1.031 2.85 1.156 3.031.125.175 2 3.156 4.938 4.313 2.438.963 2.937.769 3.469.719.531-.05 1.719-.7 1.969-1.375.244-.675.244-1.256.169-1.375-.075-.119-.275-.194-.575-.344-.3-.15-1.719-.85-1.988-.944-.269-.1-.463-.15-.656.15-.2.3-.756.944-.925 1.138-.169.188-.338.213-.638.063-.3-.15-1.269-.469-2.413-1.488-.894-.794-1.494-1.775-1.669-2.075-.175-.3-.019-.463.131-.613.131-.131.3-.344.45-.513.144-.168.194-.294.294-.494.1-.2.05-.375-.025-.525-.075-.15-.656-1.581-.906-2.163-.231-.556-.469-.481-.656-.488l-.556-.012z" />
      </svg>
    </a>
  );
}
