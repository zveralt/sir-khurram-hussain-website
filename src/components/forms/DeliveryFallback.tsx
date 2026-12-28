import { hasWhatsApp, siteConfig, whatsAppChatUrl } from "@/lib/site-config";

/** Shown when a form could not be delivered. `details` carries what the person typed into the email. */
export function DeliveryFallback({ details }: { details?: string }) {
  const { email, phoneDisplay, phoneTel } = siteConfig.contact;
  const whatsApp = hasWhatsApp() ? whatsAppChatUrl() : null;
  const mailto = details
    ? `mailto:${email}?subject=${encodeURIComponent("Free Islamiyat class")}&body=${encodeURIComponent(details)}`
    : `mailto:${email}`;

  return (
    <div role="alert" className="delivery-fallback">
      <p>
        <strong>The form didn’t go through.</strong>{" "}
        {details ? "Your details are saved in the email below. Send it, or call us." : "Email or call us instead."}
      </p>
      <div>
        <a className="btn btn-ghost" href={mailto}>
          {details ? "Email my details" : "Email us"}
        </a>
        <a className="btn btn-ghost" href={`tel:${phoneTel}`}>
          Call {phoneDisplay}
        </a>
        {whatsApp ? (
          <a className="btn btn-ghost" href={whatsApp} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
        ) : null}
      </div>
    </div>
  );
}
