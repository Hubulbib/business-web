// components/modal/modal.component.tsx
import React, { useEffect, useRef, useState, useCallback } from "react";
import styles from "./modal.module.css";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  maxWidth?: string;
  closeOnOverlayClick?: boolean;
  showCloseButton?: boolean;
  className?: string;
  swipeToClose?: boolean;
  backdropBlur?: boolean;
  showSwipeIndicator?: boolean;
  height?: "auto" | "full" | "half";
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  children,
  title,
  maxWidth = "100%",
  closeOnOverlayClick = true,
  showCloseButton = true,
  className = "",
  swipeToClose = true,
  backdropBlur = true,
  showSwipeIndicator = true,
  height = "auto",
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const startY = useRef(0);
  const currentY = useRef(0);
  const isSwiping = useRef(false);
  const [isClosing, setIsClosing] = useState(false);

  // Блокируем скролл при открытии модального окна
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";
      setIsClosing(false);
    } else {
      const timer = setTimeout(() => {
        document.body.style.overflow = "unset";
        document.body.style.touchAction = "";
      }, 300); // Ждем окончания анимации
      return () => clearTimeout(timer);
    }

    return () => {
      document.body.style.overflow = "unset";
      document.body.style.touchAction = "";
    };
  }, [isOpen]);

  // Закрытие по Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  // Обработчики свайпа
  const handleTouchStart = useCallback(
    (e: React.TouchEvent) => {
      if (!swipeToClose) return;

      startY.current = e.touches[0].clientY;
      isSwiping.current = true;
      if (modalRef.current) {
        modalRef.current.style.transition = "none";
      }
    },
    [swipeToClose]
  );

  const handleTouchMove = useCallback(
    (e: React.TouchEvent) => {
      if (!swipeToClose || !isSwiping.current || !modalRef.current) return;

      currentY.current = e.touches[0].clientY;
      const deltaY = currentY.current - startY.current;

      // Позволяем свайпать только вниз (положительный deltaY)
      if (deltaY > 0) {
        const translateY = Math.min(deltaY, 200);
        const opacity = 1 - deltaY / 400;

        modalRef.current.style.transform = `translateY(${translateY}px)`;
        modalRef.current.style.opacity = opacity.toString();

        if (overlayRef.current) {
          overlayRef.current.style.opacity = opacity.toString();
        }
      }
    },
    [swipeToClose]
  );

  const handleTouchEnd = useCallback(() => {
    if (!swipeToClose || !isSwiping.current || !modalRef.current) return;

    isSwiping.current = false;
    const deltaY = currentY.current - startY.current;

    // Восстанавливаем transition
    modalRef.current.style.transition =
      "transform 0.2s ease, opacity 0.2s ease";

    // Если свайпнули достаточно далеко, закрываем
    if (deltaY > 80) {
      handleClose();
    } else {
      // Возвращаем на место
      modalRef.current.style.transform = "translateY(0)";
      modalRef.current.style.opacity = "1";

      if (overlayRef.current) {
        overlayRef.current.style.opacity = "1";
      }
    }
  }, [swipeToClose, onClose]);

  const handleClose = useCallback(() => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
      setIsClosing(false);
    }, 250);
  }, [onClose]);

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (closeOnOverlayClick && e.target === e.currentTarget) {
      handleClose();
    }
  };

  if (!isOpen && !isClosing) return null;

  return (
    <div
      ref={overlayRef}
      className={`${styles.modalOverlay} ${
        backdropBlur ? styles.backdropBlur : ""
      } ${isClosing ? styles.closing : ""}`}
      onClick={handleOverlayClick}
    >
      <div
        ref={modalRef}
        className={`${styles.modalContainer} ${styles[height]} ${className} ${
          isClosing ? styles.closing : ""
        }`}
        style={{ maxWidth }}
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {showSwipeIndicator && swipeToClose && (
          <div className={styles.swipeIndicator}>
            <div className={styles.swipeHandle} />
          </div>
        )}

        <div className={styles.modalHeader}>
          {title && <h2 className={styles.modalTitle}>{title}</h2>}
          {showCloseButton && (
            <button
              className={styles.closeButton}
              onClick={handleClose}
              aria-label="Закрыть"
            >
              ×
            </button>
          )}
        </div>

        <div className={styles.modalContent}>{children}</div>

        <div className={styles.safeArea} />
      </div>
    </div>
  );
};
