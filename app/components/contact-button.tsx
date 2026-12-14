"use client";

import { ArrowUpRight, BriefcaseBusiness, Camera, Mail, X } from "lucide-react";
import { useId, useRef } from "react";
import { profile } from "../../content/portfolio";

type ContactButtonProps = {
  label: string;
  className?: string;
  instagramUrl?: string;
};

export function ContactButton({ label, className = "", instagramUrl }: ContactButtonProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();

  return (
    <>
      <button
        type="button"
        className={`button ${className}`}
        aria-haspopup="dialog"
        aria-controls={id}
        onClick={() => dialog.current?.showModal()}
      >
        {label} <ArrowUpRight size={16} aria-hidden="true" />
      </button>
      <dialog
        ref={dialog}
        id={id}
        className="contact-dialog"
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-description`}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="contact-dialog-content">
          <form method="dialog">
            <button className="project-arrow" aria-label="Close contact options">
              <X size={19} aria-hidden="true" />
            </button>
          </form>
          <h2 id={`${id}-title`}>Let’s talk</h2>
          <p id={`${id}-description`}>How would you like to get in touch?</p>
          <ul className="contact-options">
            <li>
              <a href={profile.linkedin}>
                <BriefcaseBusiness size={19} aria-hidden="true" />
                LinkedIn
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`}>
                <Mail size={19} aria-hidden="true" />
                Email
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </li>
            {instagramUrl && (
              <li>
                <a href={instagramUrl}>
                  <Camera size={19} aria-hidden="true" />
                  Instagram
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </li>
            )}
          </ul>
        </div>
      </dialog>
    </>
  );
}
