/* ============================================================
   Modal — reusable, accessible, animated modal
   ============================================================ */
import { useEffect, useId } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import './Modal.css';

const Modal = ({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  size = 'md',      // sm | md | lg
  hideClose = false,
}) => {
  const titleId = useId();

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape' && !hideClose) onClose(); };
    if (isOpen) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose, hideClose]);

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <div className="modal-wrapper">
          {/* Backdrop */}
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={!hideClose ? onClose : undefined}
          />

          {/* Panel */}
          <motion.div
            className={`modal-panel modal-panel--${size}`}
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.25, ease: [0.34, 1.56, 0.64, 1] }}
            role="dialog"
            aria-modal="true"
            aria-labelledby={title ? titleId : undefined}
          >
            {/* Header */}
            <div className="modal-header">
              <div className="modal-header-text">
                {title && <h2 className="modal-title" id={titleId}>{title}</h2>}
                {subtitle && <p className="modal-subtitle">{subtitle}</p>}
              </div>
              {!hideClose && (
                <button className="modal-close" onClick={onClose} aria-label="Close">
                  <X size={18} strokeWidth={2} />
                </button>
              )}
            </div>

            {/* Body */}
            <div className="modal-body">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') return modalContent;
  return createPortal(modalContent, document.body);
};

export default Modal;
