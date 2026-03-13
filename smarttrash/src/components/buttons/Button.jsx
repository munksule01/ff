import React from 'react';
import styled from 'styled-components';
import { colors } from '../../styles/colors';
import { spacing } from '../../styles/spacing';
import { typography } from '../../styles/typography';

const ButtonBase = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${spacing.sm};
  padding: ${spacing.md} ${spacing.lg};
  border: none;
  border-radius: ${spacing.radius.circle};
  font-family: ${typography.fontFamily.base};
  font-size: ${typography.fontSize.lg};
  font-weight: ${typography.fontWeight.semibold};
  line-height: ${typography.lineHeight.normal};
  transition: all 200ms ease-in-out;
  cursor: pointer;
  white-space: nowrap;
  text-transform: none;
  letter-spacing: normal;

  &:disabled {
    background-color: ${colors.disabled};
    color: ${colors.placeholder};
    cursor: not-allowed;
    opacity: 0.6;
  }

  &:active:not(:disabled) {
    transform: scale(0.98);
  }

  svg {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
  }

  @media (max-width: 768px) {
    padding: ${spacing.md} ${spacing.lg};
    font-size: ${typography.fontSize.lg};
  }
`;

const PrimaryButtonStyle = styled(ButtonBase)`
  background-color: ${colors.primary};
  color: ${colors.white};
  box-shadow: 0px 2px 8px rgba(50, 179, 74, 0.2);

  &:hover:not(:disabled) {
    background-color: ${colors.primaryDark};
    box-shadow: 0px 4px 12px rgba(50, 179, 74, 0.3);
  }

  &:active:not(:disabled) {
    background-color: ${colors.primaryDark};
  }
`;

const SecondaryButtonStyle = styled(ButtonBase)`
  background-color: ${colors.white};
  color: ${colors.darkGray};
  border: 1px solid ${colors.lightGrayAlt};
  box-shadow: 0px 1px 2px rgba(0, 0, 0, 0.05);

  &:hover:not(:disabled) {
    background-color: ${colors.lightGray};
    border-color: ${colors.mediumGray};
  }

  &:active:not(:disabled) {
    background-color: ${colors.lightGray};
  }
`;

const OutlineButtonStyle = styled(ButtonBase)`
  background-color: transparent;
  color: ${colors.primary};
  border: 2px solid ${colors.primary};

  &:hover:not(:disabled) {
    background-color: rgba(50, 179, 74, 0.05);
  }

  &:active:not(:disabled) {
    background-color: rgba(50, 179, 74, 0.1);
  }
`;

const TextButtonStyle = styled(ButtonBase)`
  background-color: transparent;
  color: ${colors.primary};
  padding: ${spacing.sm} ${spacing.md};

  &:hover:not(:disabled) {
    background-color: rgba(50, 179, 74, 0.05);
    border-radius: ${spacing.radius.md};
  }

  &:active:not(:disabled) {
    background-color: rgba(50, 179, 74, 0.1);
  }
`;

export const PrimaryButton = ({ children, icon: Icon, ...props }) => (
  <PrimaryButtonStyle {...props}>
    {Icon && <Icon />}
    {children}
  </PrimaryButtonStyle>
);

export const SecondaryButton = ({ children, icon: Icon, ...props }) => (
  <SecondaryButtonStyle {...props}>
    {Icon && <Icon />}
    {children}
  </SecondaryButtonStyle>
);

export const OutlineButton = ({ children, icon: Icon, ...props }) => (
  <OutlineButtonStyle {...props}>
    {Icon && <Icon />}
    {children}
  </OutlineButtonStyle>
);

export const TextButton = ({ children, icon: Icon, ...props }) => (
  <TextButtonStyle {...props}>
    {Icon && <Icon />}
    {children}
  </TextButtonStyle>
);

// Small variant
const SmallButtonStyle = styled(ButtonBase)`
  padding: ${spacing.sm} ${spacing.md};
  font-size: ${typography.fontSize.base};
  border-radius: ${spacing.radius.full};
`;

const SmallPrimaryButtonStyle = styled(SmallButtonStyle)`
  background-color: ${colors.primary};
  color: ${colors.white};

  &:hover:not(:disabled) {
    background-color: ${colors.primaryDark};
  }
`;

export const SmallPrimaryButton = ({ children, icon: Icon, ...props }) => (
  <SmallPrimaryButtonStyle {...props}>
    {Icon && <Icon />}
    {children}
  </SmallPrimaryButtonStyle>
);
