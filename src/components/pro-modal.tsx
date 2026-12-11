"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";

const OPEN_EVENT = "colorpalettes:open-pro-modal";

export function openProModal() {
  window.dispatchEvent(new CustomEvent(OPEN_EVENT));
}

function subscribe(callback: () => void) {
  window.addEventListener(OPEN_EVENT, callback);
  return () => window.removeEventListener(OPEN_EVENT, callback);
}

export function ProModal() {
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onOpen() { setOpen(true); }
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) { if (e.key === "Escape") setOpen(false); }
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!mounted) return null;

  return (
    <div id="modal-pro" className={open ? "is-open" : ""} aria-hidden={!open}>
      <div className="modal_container">
        <div className="modal_overlay" onClick={() => setOpen(false)} />
        <div className="modal_cell" role="dialog" aria-modal="true" aria-label="Go Pro">
          <div className="modal_element pro-modal-compact">
            <button
              type="button"
              className="modal_close-btn"
              aria-label="Close"
              onClick={() => setOpen(false)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>

            <div className="pro-modal-hero" aria-hidden="true">
              <div className="pro-modal-hero-palette">
                <span style={{ background: "#FF6B6B" }} />
                <span style={{ background: "#FFD93D" }} />
                <span style={{ background: "#6BCB77" }} />
                <span style={{ background: "#4D96FF" }} />
                <span style={{ background: "#A855F7" }} />
                <span style={{ background: "#F97316" }} />
              </div>
              <div className="pro-modal-hero-badge">
                <svg width="44" height="44" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2l2.9 5.88 6.5.94-4.7 4.58 1.1 6.47L12 16.9 6.2 19.87l1.1-6.47L2.6 8.82l6.5-.94L12 2Z" fill="url(#proStarG)" />
                  <defs>
                    <linearGradient id="proStarG" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#60A5FA" />
                      <stop offset=".5" stopColor="#A855F7" />
                      <stop offset="1" stopColor="#F97316" />
                    </linearGradient>
                  </defs>
                </svg>
                <span>PRO</span>
              </div>
            </div>

            <div id="modal-pro_left">
              <div id="modal-pro_scroller">
                <div className="pro-modal-top">
                  <div>
                    <p className="pro-modal-eyebrow">Color Palettes Pro</p>
                    <div id="modal-pro_title">Go Pro to unlock all the features.</div>
                    <div id="modal-pro_subtitle">
                      Level up your design workflow with the best color tools. Just <strong style={{ color: "var(--foreground)" }}>$3/month</strong>.
                    </div>
                  </div>
                  <div className="pro-modal-price" aria-label="3 dollars per month">
                    <span className="pro-modal-price-amount">$3</span>
                    <span className="pro-modal-price-term">/month</span>
                  </div>
                </div>

                <div id="modal-pro_features">
                  <span>All Pro features</span>
                  <div>Remove ads</div>
                  <div>Generate palettes with more colors and options</div>
                  <div>Save unlimited color palettes</div>
                  <div>Unlimited projects and collections</div>
                  <div>Save unlimited favorite colors</div>
                  <div>Pick colors from images</div>
                  <div>Create collages</div>
                  <div>Pro profile badge</div>
                  <div>Check palette contrast</div>
                  <div>View palette variations</div>
                  <div>Export palettes as PNG, SVG, PDF, CSS &amp; Tailwind</div>
                  <div>Advanced export options</div>
                  <div>Private profile</div>
                  <div>Dark mode</div>
                  <div>Support an indie developer</div>
                  <div>All future updates</div>
                </div>

                <div id="modal-pro_cancel">
                  <strong>Cancel your subscription anytime.</strong> We&apos;ll send you reminders 3 days before renewals.
                </div>
              </div>

              <div id="modal-pro_btn-container">
                <Link href="/pricing" id="modal-pro_btn" onClick={() => setOpen(false)}>
                  Upgrade for $3/month
                </Link>
                <p className="pro-modal-note">Secure checkout by Paddle. Manage or cancel anytime from your profile.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function GoProTrigger({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <button type="button" className={className} onClick={openProModal}>
      {children}
    </button>
  );
}
