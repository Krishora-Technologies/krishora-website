const WHATSAPP_NUMBER = "917977757177";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hi Krishora Technologies, I'm interested in getting custom software built for my business.",
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

export default function FloatingWhatsApp() {
  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .kr-whatsapp-fab {
              position: fixed;
              bottom: 24px;
              right: 24px;
              z-index: 9990;
              width: 58px;
              height: 58px;
              border-radius: 9999px;
              background-color: #25D366;
              color: #ffffff;
              display: flex;
              align-items: center;
              justify-content: center;
              box-shadow: 0 8px 24px rgba(37, 211, 102, 0.35), 0 2px 8px rgba(0, 0, 0, 0.12);
              transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.22s ease, background-color 0.22s ease;
              text-decoration: none;
            }
            .kr-whatsapp-fab:hover {
              transform: translateY(-3px) scale(1.06);
              background-color: #20bd5a;
              box-shadow: 0 12px 30px rgba(37, 211, 102, 0.48), 0 4px 12px rgba(0, 0, 0, 0.16);
            }
            .kr-whatsapp-fab:focus-visible {
              outline: 3px solid #2563eb;
              outline-offset: 3px;
            }
            .kr-sr-only {
              position: absolute;
              width: 1px;
              height: 1px;
              padding: 0;
              margin: -1px;
              overflow: hidden;
              clip: rect(0, 0, 0, 0);
              white-space: nowrap;
              border: 0;
            }
            @media (max-width: 640px) {
              .kr-whatsapp-fab {
                bottom: 18px;
                right: 18px;
                width: 52px;
                height: 52px;
              }
            }
          `,
        }}
      />
      <a
        href={WHATSAPP_URL}
        id="floating-whatsapp-btn"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Krishora Technologies on WhatsApp (+91 79777 57177)"
        title="Chat on WhatsApp (+91 79777 57177)"
        className="kr-whatsapp-fab"
      >
        <span className="kr-sr-only">
          Chat with Krishora Technologies on WhatsApp
        </span>
        <svg
          width="30"
          height="30"
          viewBox="0 0 32 32"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.353.615 4.651 1.784 6.678L2.667 29.333l6.814-1.787A13.27 13.27 0 0 0 16.004 29.333c7.363 0 13.33-5.97 13.33-13.333 0-7.363-5.967-13.333-13.33-13.333Zm7.775 18.884c-.328.922-1.916 1.763-2.664 1.874-.711.106-1.608.151-2.594-.163-.598-.191-1.367-.445-2.348-.869-4.131-1.785-6.828-5.948-7.034-6.224-.206-.275-1.682-2.238-1.682-4.268s1.064-3.027 1.442-3.44c.378-.412.825-.515 1.1-.515.275 0 .55.003.79.014.254.012.594-.097.929.708.344.825 1.168 2.852 1.271 3.058.103.206.172.447.034.722-.137.275-.206.447-.412.687-.206.24-.433.536-.619.72-.206.206-.421.43-.181.842.24.412 1.069 1.763 2.295 2.856 1.576 1.406 2.905 1.841 3.317 2.047.412.206.653.172.893-.103.24-.275 1.031-1.203 1.306-1.615.275-.412.55-.344.928-.206.378.137 2.405 1.134 2.818 1.34.412.206.687.309.79.481.103.172.103.997-.225 1.919Z" />
        </svg>
      </a>
    </>
  );
}
