import React from 'react';
import styled, { keyframes } from 'styled-components';
import { colors } from '../../styles/colors';
import { spacing } from '../../styles/spacing';
import { typography } from '../../styles/typography';

// Loading Spinner
const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const SpinnerStyle = styled.div`
  width: ${props => props.size || '48px'};
  height: ${props => props.size || '48px'};
  border: 3px solid ${colors.lightGrayAlt};
  border-top: 3px solid ${colors.primary};
  border-radius: 50%;
  animation: ${spin} 1s linear infinite;
`;

export const LoadingSpinner = ({ size = '48px', centered = true }) => {
  if (centered) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: spacing.lg }}>
        <SpinnerStyle size={size} />
      </div>
    );
  }
  return <SpinnerStyle size={size} />;
};

// Skeleton Loading Card
const SkeletonLine = styled.div`
  height: ${props => props.height || '16px'};
  background: linear-gradient(90deg, ${colors.lightGray} 25%, ${colors.lightGrayAlt} 75%, ${colors.lightGray} 100%);
  background-size: 200% 100%;
  border-radius: ${spacing.radius.md};
  margin-bottom: ${props => props.marginBottom || spacing.md};
  animation: loading 1.5s infinite;

  @keyframes loading {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }
`;

export const SkeletonCard = () => (
  <div style={{ backgroundColor: colors.white, padding: spacing.lg, borderRadius: spacing.radius.lg, marginBottom: spacing.md }}>
    <SkeletonLine width="40%" height="24px" marginBottom={spacing.md} />
    <SkeletonLine height="16px" marginBottom={spacing.sm} />
    <SkeletonLine width="80%" height="16px" marginBottom={spacing.md} />
    <SkeletonLine width="60%" height="16px" />
  </div>
);

// Error State
const ErrorContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${spacing.xl};
  text-align: center;
  min-height: 300px;
`;

const ErrorIcon = styled.div`
  font-size: 64px;
  margin-bottom: ${spacing.lg};
`;

const ErrorTitle = styled.h3`
  font-size: ${typography.fontSize['2xl']};
  font-weight: ${typography.fontWeight.bold};
  color: ${colors.darkGray};
  margin-bottom: ${spacing.sm};
`;

const ErrorMessage = styled.p`
  font-size: ${typography.fontSize.base};
  color: ${colors.mediumGray};
  margin-bottom: ${spacing.lg};
  line-height: ${typography.lineHeight.relaxed};
`;

const RetryButton = styled.button`
  background-color: ${colors.primary};
  color: ${colors.white};
  border: none;
  padding: ${spacing.md} ${spacing.xl};
  border-radius: ${spacing.radius.full};
  font-size: ${typography.fontSize.lg};
  font-weight: ${typography.fontWeight.semibold};
  cursor: pointer;
  transition: all 200ms ease-in-out;

  &:hover {
    background-color: ${colors.primaryDark};
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }
`;

export const ErrorState = ({ icon = '❌', title = 'Something went wrong', message, onRetry }) => (
  <ErrorContainer>
    <ErrorIcon>{icon}</ErrorIcon>
    <ErrorTitle>{title}</ErrorTitle>
    <ErrorMessage>{message}</ErrorMessage>
    {onRetry && <RetryButton onClick={onRetry}>Try again</RetryButton>}
  </ErrorContainer>
);

// Empty State
const EmptyContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${spacing.xl};
  text-align: center;
  min-height: 400px;
`;

const EmptyIcon = styled.div`
  font-size: 80px;
  margin-bottom: ${spacing.lg};
  opacity: 0.5;
`;

const EmptyTitle = styled.h3`
  font-size: ${typography.fontSize['2xl']};
  font-weight: ${typography.fontWeight.bold};
  color: ${colors.darkGray};
  margin-bottom: ${spacing.sm};
`;

const EmptyMessage = styled.p`
  font-size: ${typography.fontSize.base};
  color: ${colors.mediumGray};
  margin-bottom: ${spacing.xl};
  line-height: ${typography.lineHeight.relaxed};
  max-width: 300px;
`;

const PrimaryActionButton = styled.button`
  background-color: ${colors.primary};
  color: ${colors.white};
  border: none;
  padding: ${spacing.md} ${spacing.xl};
  border-radius: ${spacing.radius.full};
  font-size: ${typography.fontSize.lg};
  font-weight: ${typography.fontWeight.semibold};
  cursor: pointer;
  transition: all 200ms ease-in-out;

  &:hover {
    background-color: ${colors.primaryDark};
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }
`;

export const EmptyState = ({
  icon = '📭',
  title = 'Nothing here yet',
  message = 'Get started by creating your first request',
  buttonText = 'Get started',
  onAction,
}) => (
  <EmptyContainer>
    <EmptyIcon>{icon}</EmptyIcon>
    <EmptyTitle>{title}</EmptyTitle>
    <EmptyMessage>{message}</EmptyMessage>
    {onAction && <PrimaryActionButton onClick={onAction}>{buttonText}</PrimaryActionButton>}
  </EmptyContainer>
);

// Loading State Wrapper
export const LoadingState = ({ isLoading, error, isEmpty, children, onRetry, onEmptyAction }) => {
  if (isLoading) {
    return (
      <div style={{ padding: spacing.lg }}>
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
    );
  }

  if (error) {
    return <ErrorState message={error} onRetry={onRetry} />;
  }

  if (isEmpty) {
    return <EmptyState onAction={onEmptyAction} />;
  }

  return children;
};
