"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent, type MouseEvent as ReactMouseEvent } from "react";
import { DEMO_HASH, demo } from "@/lib/content";
import { getLenis } from "@/lib/scroll";

type FieldName = "name" | "email" | "company" | "phone" | "message";
type Errors = Partial<Record<"name" | "email" | "company", string>>;
type Status = "idle" | "sending" | "sent" | "failed";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(data: Record<FieldName, string>): Errors {
  const e: Errors = {};
  if (data.name.trim().length < 2) e.name = demo.errors.name;
  if (!EMAIL.test(data.email.trim())) e.email = demo.errors.email;
  if (!data.company.trim()) e.company = demo.errors.company;
  return e;
}

/**
 * "Request a Demo" popup. Any link to DEMO_HASH (every "Talk to an Expert" button) opens it,
 * as does visiting the page with that hash, so the dialog can be linked to directly.
 * Uses the native <dialog> for focus trapping, Esc to close and an inert page behind it.
 */
export function DemoDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  const show = useCallback(() => {
    const d = ref.current;
    if (!d || d.open) return;
    setStatus((s) => (s === "sent" ? "idle" : s));
    d.showModal();
    setOpen(true);
  }, []);

  const close = useCallback(() => ref.current?.close(), []);

  // Open from any DEMO_HASH link, and from the URL hash on load.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.(`a[href="${DEMO_HASH}"]`);
      if (!a) return;
      e.preventDefault();
      show();
    };
    document.addEventListener("click", onClick);
    if (window.location.hash === DEMO_HASH) show();
    return () => document.removeEventListener("click", onClick);
  }, [show]);

  // Freeze the smooth-scrolled page while the dialog is open.
  useEffect(() => {
    document.documentElement.classList.toggle("demo-open", open);
    const lenis = getLenis();
    if (open) lenis?.stop();
    else if (!document.documentElement.classList.contains("menu-open")) lenis?.start();
  }, [open]);

  const onClose = () => {
    setOpen(false);
    setErrors({});
    if (window.location.hash === DEMO_HASH) history.replaceState(null, "", window.location.pathname + window.location.search);
    if (status !== "sending") {
      if (status === "sent") formRef.current?.reset();
      setStatus("idle");
    }
  };

  // Clicking the dimmed backdrop (outside the panel) closes the dialog.
  const onBackdrop = (e: ReactMouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) close();
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      company: String(fd.get("company") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      message: String(fd.get("message") ?? ""),
    };
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      (e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/demo-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, website: String(fd.get("website") ?? "") }),
      });
      setStatus(res.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  };

  const field = (name: "name" | "email" | "company", type = "text") => {
    const f = demo.fields[name];
    const err = errors[name];
    return (
      <div className={`demo__field${err ? " has-error" : ""}`}>
        <label htmlFor={`demo-${name}`}>{f.label}</label>
        <input
          id={`demo-${name}`}
          name={name}
          type={type}
          autoComplete={f.autoComplete}
          required
          aria-invalid={err ? true : undefined}
          aria-describedby={err ? `demo-${name}-err` : undefined}
          onInput={() => err && setErrors((x) => ({ ...x, [name]: undefined }))}
        />
        {err && (
          <p className="demo__error" id={`demo-${name}-err`}>
            {err}
          </p>
        )}
      </div>
    );
  };

  return (
    <dialog ref={ref} className="demo" aria-labelledby="demo-title" onClose={onClose} onClick={onBackdrop} data-lenis-prevent>
      <div className="demo__panel">
        <header className="demo__head">
          <div>
            <h2 className="demo__title" id="demo-title">
              {status === "sent" ? demo.success.title : demo.title}
            </h2>
            <p className="demo__sub">{status === "sent" ? demo.success.body : demo.subtitle}</p>
          </div>
          <button type="button" className="demo__close" aria-label="Close" onClick={close}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M4 4l8 8M12 4l-8 8" />
            </svg>
          </button>
        </header>

        {status === "sent" ? (
          <div className="demo__done">
            <span className="demo__tick" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M5 12.5l4.2 4.2L19 7" />
              </svg>
            </span>
            <button type="button" className="demo__submit" onClick={close} autoFocus>
              {demo.success.close}
            </button>
          </div>
        ) : (
          <form ref={formRef} className="demo__form" noValidate onSubmit={onSubmit}>
            {field("name")}
            {field("email", "email")}
            {field("company")}
            <div className="demo__field">
              <label htmlFor="demo-phone">{demo.fields.phone.label}</label>
              <input
                id="demo-phone"
                name="phone"
                type="tel"
                autoComplete={demo.fields.phone.autoComplete}
                placeholder={demo.fields.phone.placeholder}
              />
            </div>
            <div className="demo__field">
              <label htmlFor="demo-message">{demo.fields.message.label}</label>
              <textarea id="demo-message" name="message" rows={4} placeholder={demo.fields.message.placeholder} />
            </div>
            {/* Spam trap: hidden from people, filled in by bots. */}
            <div className="demo__trap" aria-hidden="true">
              <label htmlFor="demo-website">Website</label>
              <input id="demo-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            {status === "failed" && (
              <p className="demo__error demo__error--form" role="alert">
                {demo.errors.generic}
              </p>
            )}

            <button type="submit" className="demo__submit" disabled={status === "sending"}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21 3L10 14M21 3l-7 18-4-7-7-4 18-7z" />
              </svg>
              <span>{status === "sending" ? demo.sending : demo.submit}</span>
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
}
