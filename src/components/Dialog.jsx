import { useEffect, useRef } from "react";
import { FaXmark } from "react-icons/fa6";
import { useText } from "../lib/useText";

/** A window above the page. The browser keeps the focus inside and closes it with Escape. */
export default function Dialog({ open, onClose, label, className = "", children }) {
  const ref = useRef(null);
  const { t } = useText();

  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={`dialog ${className}`}
      onClose={onClose}
      onClick={(event) => event.target === ref.current && onClose()}
    >
      {open && (
        <>
          <button type="button" className="icon-button absolute top-3 right-3 z-10" onClick={onClose} aria-label={t.close}>
            <FaXmark aria-hidden="true" />
          </button>
          {children}
        </>
      )}
    </dialog>
  );
}
