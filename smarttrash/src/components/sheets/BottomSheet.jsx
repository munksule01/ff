import React, { useState, useRef, useEffect, useCallback } from 'react';
import styled from 'styled-components';
import { colors } from '../../styles/colors';
import { spacing, shadows } from '../../styles/spacing';

const BottomSheetOverlay = styled.div`
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, ${props => props.isOpen ? 0.3 : 0});
  backdrop-filter: blur(${props => props.isOpen ? '2px' : '0px'});
  transition: all 200ms ease-in-out;
  z-index: 39;
  pointer-events: ${props => props.isOpen ? 'auto' : 'none'};
`;

const BottomSheetContainer = styled.div`
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: ${colors.white};
  border-radius: ${spacing.radius.full} ${spacing.radius.full} 0 0;
  box-shadow: ${shadows.lg};
  z-index: 50;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  transform: translateY(${props => props.isOpen ? '0' : '100%'});
  transition: transform 300ms cubic-bezier(0.4, 0, 0.2, 1);
  touch-action: none;

  @media (max-width: 768px) {
    max-height: 100vh;
  }
`;

const DragHandle = styled.div`
  width: 40px;
  height: 4px;
  background-color: ${colors.lightGrayAlt};
  border-radius: 2px;
  margin: ${spacing.md} auto ${spacing.sm};
  cursor: grab;

  &:active {
    cursor: grabbing;
  }
`;

const BottomSheetContent = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 0 ${spacing.lg} ${spacing.lg};
  padding-bottom: max(${spacing.lg}, env(safe-area-inset-bottom));

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: ${colors.lightGrayAlt};
    border-radius: 3px;
  }
`;

export const BottomSheet = ({
  isOpen,
  onClose,
  children,
  title,
  isDraggable = true,
  showDragHandle = true,
  height,
  footerContent,
}) => {
  const contentRef = useRef(null);
  const [startY, setStartY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragStart = (e) => {
    if (!isDraggable) return;
    setStartY(e.touches?.[0]?.clientY || e.clientY);
    setIsDragging(true);
  };

  const handleDragEnd = useCallback(() => {
    setIsDragging(false);
    onClose();
  }, [onClose]);

  const handleDragMove = useCallback((e) => {
    if (!isDragging) return;

    const currentY = e.touches?.[0]?.clientY || e.clientY;
    const diff = currentY - startY;

    // Only close if dragging down
    if (diff > 100 && contentRef.current?.scrollTop === 0) {
      handleDragEnd();
    }
  }, [isDragging, startY, handleDragEnd]);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleDragMove);
      window.addEventListener('mouseup', handleDragEnd);
      window.addEventListener('touchmove', handleDragMove);
      window.addEventListener('touchend', handleDragEnd);

      return () => {
        window.removeEventListener('mousemove', handleDragMove);
        window.removeEventListener('mouseup', handleDragEnd);
        window.removeEventListener('touchmove', handleDragMove);
        window.removeEventListener('touchend', handleDragEnd);
      };
    }
  }, [isDragging, handleDragMove, handleDragEnd]);

  return (
    <>
      <BottomSheetOverlay isOpen={isOpen} onClick={onClose} />
      <BottomSheetContainer isOpen={isOpen} style={{ maxHeight: height }}>
        {showDragHandle && (
          <div onMouseDown={handleDragStart} onTouchStart={handleDragStart} style={{ cursor: 'grab' }}>
            <DragHandle />
          </div>
        )}
        {title && (
          <div style={{ padding: `0 ${spacing.lg}`, paddingTop: spacing.md }}>
            <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 600 }}>{title}</h2>
          </div>
        )}
        <BottomSheetContent ref={contentRef}>{children}</BottomSheetContent>
        {footerContent && (
          <div
            style={{
              padding: `${spacing.md} ${spacing.lg} max(${spacing.lg}, env(safe-area-inset-bottom))`,
              borderTop: `1px solid ${colors.lightGrayAlt}`,
            }}
          >
            {footerContent}
          </div>
        )}
      </BottomSheetContainer>
    </>
  );
};

// Modal Bottom Sheet (like confirmation dialogs)
export const ModalBottomSheet = ({
  isOpen,
  onClose,
  title,
  children,
  onConfirm,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  isDangerous = false,
}) => {
  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      showDragHandle={false}
    >
      <div style={{ padding: `${spacing.lg} 0` }}>
        {children}
      </div>
      <div
        style={{
          display: 'flex',
          gap: spacing.md,
          marginTop: spacing.lg,
        }}
      >
        <button
          onClick={onClose}
          style={{
            flex: 1,
            padding: `${spacing.md} ${spacing.lg}`,
            backgroundColor: colors.lightGray,
            border: 'none',
            borderRadius: spacing.radius.full,
            fontSize: '16px',
            fontWeight: 600,
            cursor: 'pointer',
            color: colors.darkGray,
          }}
        >
          {cancelText}
        </button>
        <button
          onClick={onConfirm}
          style={{
            flex: 1,
            padding: `${spacing.md} ${spacing.lg}`,
            backgroundColor: isDangerous ? colors.error : colors.primary,
            border: 'none',
            borderRadius: spacing.radius.full,
            fontSize: '16px',
            fontWeight: 600,
            cursor: 'pointer',
            color: colors.white,
          }}
        >
          {confirmText}
        </button>
      </div>
    </BottomSheet>
  );
};
