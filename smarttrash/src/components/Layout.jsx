import React from 'react';
import styled from 'styled-components';
import { colors } from '../styles/colors';
import { spacing, shadows } from '../styles/spacing'; 

// Page container
export const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 375px;
  height: 100vh;
  margin: 0 auto;
  background-color: ${colors.white};
  position: relative;
  overflow: hidden;

  @media (max-width: 768px) {
    max-width: 100%;
  }
`;

// Page header
export const PageHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${spacing.md} ${spacing.lg};
  border-bottom: 1px solid ${colors.lightGrayAlt};
  background-color: ${colors.white};
  gap: ${spacing.md};
  z-index: 30;
`;

const HeaderTitle = styled.h1`
  font-size: 24px;
  font-weight: 700;
  color: ${colors.darkGray};
  margin: 0;
  flex: 1;
`;

const HeaderSubtitle = styled.p`
  font-size: 14px;
  color: ${colors.mediumGray};
  margin: 0;
  padding: 0;
`;

export const Header = ({ title, subtitle, leftAction, rightAction }) => (
  <PageHeader>
    <div style={{ flex: 1 }}>
      {leftAction}
      {title && <HeaderTitle>{title}</HeaderTitle>}
      {subtitle && <HeaderSubtitle>{subtitle}</HeaderSubtitle>}
    </div>
    {rightAction && <div>{rightAction}</div>}
  </PageHeader>
);

// Page content area (scrollable)
export const PageContent = styled.div`
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: ${spacing.lg};
  padding-top: ${spacing.md};
  padding-bottom: ${spacing.lg};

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

// Page footer/action bar
export const PageFooter = styled.div`
  padding: ${spacing.md} ${spacing.lg};
  padding-bottom: max(${spacing.lg}, env(safe-area-inset-bottom));
  border-top: 1px solid ${colors.lightGrayAlt};
  background-color: ${colors.white};
  display: flex;
  gap: ${spacing.md};
  z-index: 30;

  button {
    flex: 1;
  }
`;

// Map container for tracking screens
export const MapContainer = styled.div`
  width: 100%;
  height: ${props => props.height || '60vh'};
  background-color: ${colors.lightGray};
  position: relative;
  border-radius: ${spacing.radius.lg};
  overflow: hidden;
`;

// Card container for stacking multiple cards
export const CardStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
`;

// Step indicator
export const StepIndicator = styled.div`
  display: flex;
  gap: ${spacing.sm};
  margin-bottom: ${spacing.lg};
  align-items: center;
  justify-content: center;
`;

const Step = styled.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: ${props => (props.active ? colors.primary : colors.lightGrayAlt)};
  transition: all 200ms ease-in-out;
`;

export const Steps = ({ current, total }) => (
  <StepIndicator>
    {Array.from({ length: total }).map((_, i) => (
      <Step key={i} active={i < current} />
    ))}
  </StepIndicator>
);

// Section title
export const SectionTitle = styled.h2`
  font-size: 18px;
  font-weight: 700;
  color: ${colors.darkGray};
  margin-bottom: ${spacing.md};
  margin-top: ${spacing.lg};

  &:first-child {
    margin-top: 0;
  }
`;

// Form group
export const FormGroup = styled.div`
  margin-bottom: ${spacing.lg};

  &:last-child {
    margin-bottom: 0;
  }
`;

// Grid layout
export const Grid = styled.div`
  display: grid;
  grid-template-columns: ${props => props.columns || '1fr 1fr'};
  gap: ${spacing.md};
`;

// Flex spacer
export const FlexSpacer = styled.div`
  flex: 1;
`;

// Divider
export const Divider = styled.div`
  height: 1px;
  background-color: ${colors.lightGrayAlt};
  margin: ${spacing.lg} 0;
`;

// Progress bar
const ProgressBarContainer = styled.div`
  width: 100%;
  height: 4px;
  background-color: ${colors.lightGrayAlt};
  border-radius: 2px;
  overflow: hidden;
  margin-bottom: ${spacing.md};
`;

const ProgressBarFill = styled.div`
  height: 100%;
  background-color: ${colors.primary};
  transition: width 300ms ease-in-out;
  width: ${props => props.progress}%;
`;

export const ProgressBar = ({ progress }) => (
  <ProgressBarContainer>
    <ProgressBarFill progress={progress} />
  </ProgressBarContainer>
);

// Status badge
const BadgeStyle = styled.span`
  display: inline-block;
  padding: ${spacing.xs} ${spacing.sm};
  background-color: ${props => props.variant === 'success' ? colors.success : props.variant === 'warning' ? colors.warning : colors.error};
  color: ${colors.white};
  border-radius: ${spacing.radius.full};
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
`;

export const Badge = ({ children, variant = 'success' }) => (
  <BadgeStyle variant={variant}>{children}</BadgeStyle>
);
