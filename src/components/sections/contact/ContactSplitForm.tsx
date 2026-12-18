import { useState } from "react";
import { CheckSquare, Square } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import TextAnimation from "@/components/ui/TextAnimation";
import ImageOrVideo from "@/components/ui/ImageOrVideo";
import { useSiteForm } from "@/components/kit/submitForm";

type InputField = {
  name: string;
  type: string;
  placeholder: string;
  label?: string;
  required?: boolean;
};

type TextareaField = {
  name: string;
  placeholder: string;
  label?: string;
  rows?: number;
  required?: boolean;
};

type ContactSplitFormProps = {
  tag: string;
  title: string;
  description: string;
  inputs: InputField[];
  textarea?: TextareaField;
  buttonText: string;
  textAnimation: "slide-up" | "fade-blur" | "fade";
} & ({ imageSrc: string; videoSrc?: never } | { videoSrc: string; imageSrc?: never });

const ContactSplitForm = ({
  tag,
  title,
  description,
  inputs,
  textarea,
  buttonText,
  imageSrc,
  videoSrc,
  textAnimation,
}: ContactSplitFormProps) => {
  const form = useSiteForm();
  const [consented, setConsented] = useState(false);
  const [consentError, setConsentError] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    if (!consented) {
      e.preventDefault();
      setConsentError(true);
      return;
    }
    setConsentError(false);
    form.onSubmit(e);
  };

  return (
    <section aria-label="Contact section" className="py-20">
      <div className="w-content-width mx-auto">
        <ScrollReveal variant="slide-up" className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <div className="p-6 md:p-10 card rounded flex flex-col justify-center">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              {form.honeypot}
              <div className="flex flex-col items-start gap-2 text-left">
                <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
                  <p>{tag}</p>
                </div>

                <TextAnimation
                  text={title}
                  variant={textAnimation}
                  gradientText={true}
                  tag="h2"
                  className="text-3xl md:text-4xl 2xl:text-5xl leading-[1.15] font-semibold text-balance text-foreground"
                />

                <TextAnimation
                  text={description}
                  variant={textAnimation}
                  gradientText={false}
                  tag="p"
                  className="text-base md:text-lg leading-snug text-foreground/75 text-balance"
                />
              </div>

              <div className="flex flex-col gap-4">
                {inputs.map((input) => (
                  <div key={input.name} className="flex flex-col gap-1.5">
                    {input.label && (
                      <label htmlFor={input.name} className="text-xs font-semibold text-foreground/80">
                        {input.label}
                      </label>
                    )}
                    <input
                      id={input.name}
                      name={input.name}
                      type={input.type}
                      placeholder={input.placeholder}
                      required={input.required}
                      aria-label={input.label || input.placeholder}
                      className="w-full px-4 py-3 text-sm bg-background/80 text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary-cta/30 focus:border-primary-cta card rounded transition-colors"
                    />
                  </div>
                ))}

                {textarea && (
                  <div className="flex flex-col gap-1.5">
                    {textarea.label && (
                      <label htmlFor={textarea.name} className="text-xs font-semibold text-foreground/80">
                        {textarea.label}
                      </label>
                    )}
                    <textarea
                      id={textarea.name}
                      name={textarea.name}
                      placeholder={textarea.placeholder}
                      required={textarea.required}
                      rows={textarea.rows || 4}
                      aria-label={textarea.label || textarea.placeholder}
                      className="w-full px-4 py-3 text-sm bg-background/80 text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary-cta/30 focus:border-primary-cta resize-none card rounded transition-colors"
                    />
                  </div>
                )}

                {/* Mandatory Consent Checkbox */}
                <div className="flex flex-col gap-1.5 p-3.5 card rounded bg-background/50 border border-border/60">
                  <label className="flex items-start gap-3 cursor-pointer select-none group">
                    <input
                      type="checkbox"
                      checked={consented}
                      onChange={(e) => {
                        setConsented(e.target.checked);
                        if (e.target.checked) setConsentError(false);
                      }}
                      required
                      className="sr-only"
                    />
                    <div className="mt-0.5 shrink-0 text-primary-cta">
                      {consented ? (
                        <CheckSquare className="size-5 text-primary-cta" />
                      ) : (
                        <Square className="size-5 text-foreground/40 group-hover:text-foreground/70 transition-colors" />
                      )}
                    </div>
                    <span className="text-xs text-foreground/80 leading-relaxed">
                      I consent to Bona Labs storing and processing my submitted information to contact me regarding AI agent deployment, and I agree to the{" "}
                      <a href="/terms" className="text-primary-cta font-medium hover:underline">
                        Terms & Conditions
                      </a>.
                    </span>
                  </label>
                  {consentError && (
                    <p className="text-xs font-semibold text-red-500 pl-8">
                      Please check the consent box before submitting.
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={form.sending}
                  className="flex items-center justify-center w-full h-11 px-6 text-sm font-semibold primary-button text-primary-cta-text rounded cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-transform active:scale-[0.99] mt-2 shadow"
                >
                  {form.sending ? "Sending..." : buttonText}
                </button>

                {form.sent && (
                  <p className="text-sm text-emerald-800 text-center font-medium bg-emerald-500/10 py-2.5 px-4 rounded border border-emerald-500/30">
                    Thank you! Your request has been received. Our team will contact you shortly.
                  </p>
                )}

                {form.failed && (
                  <p className="text-sm text-red-800 text-center font-medium bg-red-500/10 py-2.5 px-4 rounded border border-red-500/30">
                    {form.error || "Failed to send request. Please try again."}
                  </p>
                )}
              </div>
            </form>
          </div>

          <div className="h-80 md:h-auto card rounded overflow-hidden relative min-h-[350px] flex flex-col justify-end">
            <ImageOrVideo
              imageSrc={imageSrc}
              videoSrc={videoSrc}
              className="absolute inset-0 size-full object-cover"
            />
            <div className="relative z-10 p-6 md:p-8 bg-gradient-to-t from-background via-background/80 to-transparent pt-16">
              <div className="px-3 py-1 mb-2 text-xs card rounded w-fit">
                <p>24/7 AI Administration</p>
              </div>
              <h3 className="text-2xl md:text-3xl font-semibold text-foreground leading-snug">
                Ready to transform your practice scheduling?
              </h3>
              <p className="text-sm md:text-base text-foreground/75 mt-2 leading-relaxed">
                Book a consultation to see how Bona Labs AI agents automate appointments and calendar management.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ContactSplitForm;
