import { useEffect, useRef } from "react";

export default function Modal({ title, message, onClose }) {
  const okBtn = useRef(null);

  useEffect(() => {
    okBtn.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="overlay" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="modal-title">{title}</h2>
        <p>{message}</p>
        <button ref={okBtn} className="btn" onClick={onClose}>
          OK
        </button>
      </div>
    </div>
  );
}