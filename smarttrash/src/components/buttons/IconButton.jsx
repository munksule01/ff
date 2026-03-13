import React from 'react';
import styled from 'styled-components';
import { colors } from '../../styles/colors';
import { spacing, shadows } from '../../styles/spacing';

const IconButtonStyle = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: ${spacing.radius.circle};
  background-color: transparent;
  border: none;
  cursor: pointer;
  transition: all 200ms ease-in-out;
  flex-shrink: 0;

  svg {
    width: 24px;
    height: 24px;
    color: ${props => props.color || colors.darkGray};
    transition: color 200ms ease-in-out;
  }

  &:hover:not(:disabled) {
    background-color: ${colors.lightGray};
  }

  &:active:not(:disabled) {
    background-color: ${colors.lightGrayAlt};
    transform: scale(0.95);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const FloatingActionButtonStyle = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  position: fixed;
  bottom: 24px;
  right: 24px;
  width: 60px;
  height: 60px;
  border-radius: ${spacing.radius.circle};
  background-color: ${colors.primary};
  color: ${colors.white};
  border: none;
  cursor: pointer;
  box-shadow: ${shadows.lg};
  transition: all 200ms ease-in-out;
  z-index: 40;

  svg {
    width: 28px;
    height: 28px;
  }

  &:hover:not(:disabled) {
    background-color: ${colors.primaryDark};
    transform: scale(1.05);
    box-shadow: ${shadows.xl};
  }

  &:active:not(:disabled) {
    transform: scale(0.95);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  @media (max-width: 768px) {
    bottom: 16px;
    right: 16px;
    width: 56px;
    height: 56px;

    svg {
      width: 26px;
      height: 26px;
    }
  }
`;

export const IconButton = ({ icon: Icon, color, ...props }) => (
  <IconButtonStyle color={color} {...props}>
    {Icon && <Icon />}
  </IconButtonStyle>
);

export const FloatingActionButton = ({ icon: Icon, onClick, disabled, ...props }) => (
  <FloatingActionButtonStyle onClick={onClick} disabled={disabled} {...props}>
    {Icon && <Icon />}
  </FloatingActionButtonStyle>
);

// Badge button (for counts/notifications)
const BadgeButtonStyle = styled.button`
  position: relative;
  background-color: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    width: 24px;
    height: 24px;
    color: ${colors.darkGray};
  }
`;

const Badge = styled.span`
  position: absolute;
  top: -4px;
  right: -4px;
  background-color: ${colors.error};
  color: ${colors.white};
  border-radius: ${spacing.radius.circle};
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 700;
  line-height: 1;
`;

export const BadgeButton = ({ icon: Icon, badgeCount, onClick, ...props }) => (
  <BadgeButtonStyle onClick={onClick} {...props}>
    {Icon && <Icon />}
    {badgeCount > 0 && <Badge>{badgeCount > 99 ? '99+' : badgeCount}</Badge>}
  </BadgeButtonStyle>
);
