import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contactPrefill, validateContact } from "@/lib/wma-data";
export function ContactForm({ service }: { service?: string }) {
  const [values, setValues] = useState(() => ({
    name: "",
    email: "",
    phone: "",
    ...contactPrefill(service),
  }));
  const [errors, setErrors] = useState<ReturnType<typeof validateContact>>({});
  const [sending, setSending] = useState(false);
  useEffect(() => {
    setValues((previous) => ({ ...previous, ...contactPrefill(service) }));
    setErrors({});
  }, [service]);
  const change = (key: keyof typeof values, value: string) => {
    setValues((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => ({ ...previous, [key]: "" }));
  };
  const submit = (event: FormEvent<HTMLFormElement>) => {
    const next = validateContact(values);
    setErrors(next);
    if (Object.keys(next).length) {
      event.preventDefault();
      const first = Object.keys(next)[0];
      if (first)
        event.currentTarget
          .querySelector<HTMLInputElement>(`[name="${first}"]`)
          ?.focus();
      return;
    }
    setSending(true);
  };
  return (
    <form
      action="https://www.webmasteragency.fr/contact/message"
      method="POST"
      onSubmit={submit}
      noValidate
      className="contact-form"
    >
      <span className="eyebrow">VOTRE PROJET</span>
      <h2>Faisons connaissance.</h2>
      <div className="form-grid">
        {(
          [
            {
              key: "name",
              label: "Votre nom",
              placeholder: "Nom et prénom",
              type: "text",
            },
            {
              key: "email",
              label: "Votre adresse e-mail",
              placeholder: "email@entreprise.com",
              type: "email",
            },
            {
              key: "phone",
              label: "Votre téléphone",
              placeholder: "+221 …",
              type: "tel",
            },
            {
              key: "subject",
              label: "Objet de votre demande",
              placeholder: "Parlons de votre projet",
              type: "text",
            },
          ] as const
        ).map((field) => (
          <div
            className={`form-field ${field.key === "subject" ? "full-width" : ""}`}
            key={field.key}
          >
            <label htmlFor={`contact-${field.key}`}>
              {field.label} <span>*</span>
            </label>
            <input
              id={`contact-${field.key}`}
              name={field.key}
              type={field.type}
              autoComplete={
                field.key === "name"
                  ? "name"
                  : field.key === "email"
                    ? "email"
                    : field.key === "phone"
                      ? "tel"
                      : "off"
              }
              required
              value={values[field.key]}
              onChange={(event) => change(field.key, event.target.value)}
              placeholder={field.placeholder}
              aria-invalid={Boolean(errors[field.key])}
              aria-describedby={
                errors[field.key] ? `error-${field.key}` : undefined
              }
            />
            {errors[field.key] && (
              <p role="alert" id={`error-${field.key}`} className="form-error">
                {errors[field.key]}
              </p>
            )}
          </div>
        ))}
      </div>
      <div className="form-field">
        <label htmlFor="contact-message">
          Votre message <span>*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          required
          value={values.message}
          onChange={(event) => change("message", event.target.value)}
          placeholder="Votre idée, vos objectifs, vos envies…"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "error-message" : undefined}
        />
        {errors.message && (
          <p role="alert" id="error-message" className="form-error">
            {errors.message}
          </p>
        )}
      </div>
      <div className="form-submit">
        <p>
          Vos informations sont utilisées uniquement
          <br />
          pour répondre à votre demande.
        </p>
        <Button variant="agency" type="submit" disabled={sending}>
          {sending ? (
            <>
              Transmission… <LoaderCircle className="spin" />
            </>
          ) : (
            <>
              Envoyer le message <ArrowUpRight />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
