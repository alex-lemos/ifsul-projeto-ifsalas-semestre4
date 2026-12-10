import { useRef } from "react";
import { createPortal } from "react-dom";

import "./Modal.css";

export default function Modal({ title, close, children }) {
  const overlayRef = useRef(null);

  return createPortal(
    <div
      // Overlay - clica fora do modal para fechar
      className="modal-overlay"
      ref={overlayRef}
      onClick={(event) => {
        if (event.target === overlayRef.current) close();
      }}
    >
      {/* Conteúdo do modal */}
      <div className="modal-panel">
        <h2 className="modal-title">{title}</h2>
        <div className="modal-content">{children}</div>
      </div>
    </div>,
    document.body,
  );
}