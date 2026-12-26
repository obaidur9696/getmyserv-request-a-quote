import { useEffect, useRef, type ReactNode } from "react";
import Icon from "./Icon";

type Props = {
  title: string;
  children: ReactNode;
  onClose: () => void;
  busy?: boolean;
};

export default function Modal({ title, children, onClose, busy }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog ref={dialog} aria-labelledby="dialog-heading" className="request-modal"
      onCancel={(event) => {
        event.preventDefault();
        if (!busy) onClose();
      }}
      onClick={(event) => {
        if (!busy && event.target === event.currentTarget) onClose();
      }}>
      <div className="p-5 sm:p-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 id="dialog-heading" className="text-2xl">{title}</h2>
          <button aria-label="Close" disabled={busy} onClick={onClose}
            className="grid size-10 place-items-center rounded-full bg-canvas text-muted hover:bg-brand-soft hover:text-brand">
            <Icon name="close" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
