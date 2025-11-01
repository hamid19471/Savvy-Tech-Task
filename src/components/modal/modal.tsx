import { useEffect, type FC } from "react";
import { createPortal } from "react-dom";
import type { ModalProps } from "./modal.types";
import { modalContent, modalOverlay } from "./modal.style";

export const Modal: FC<ModalProps> = ({ isOpen, onClose, children }) => {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return createPortal(
    <div className={modalOverlay()} onClick={onClose}>
      <div className={modalContent()} onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>,
    document.body
  );
};
