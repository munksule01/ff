import React, { useEffect } from 'react';
import styled from 'styled-components';
import { colors } from '../styles/colors';
import { spacing } from '../styles/spacing';
import { LoadingSpinner } from '../components/utils/States';

const SplashContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  width: 100%;
  background: linear-gradient(135deg, ${colors.primary}20 0%, ${colors.primary}10 100%);
  padding: ${spacing.lg};
  text-align: center;
`;

const Logo = styled.div`
  font-size: 80px;
  margin-bottom: ${spacing.lg};
  animation: bounce 2s infinite;

  @keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-20px); }
  }
`;

const LogoText = styled.h1`
  font-size: 32px;
  font-weight: 700;
  color: ${colors.primary};
  margin: 0 0 ${spacing.sm} 0;
`;

const Tagline = styled.p`
  font-size: 14px;
  color: ${colors.mediumGray};
  margin-bottom: ${spacing['2xl']};
  max-width: 200px;
`;

const Spinner = styled(LoadingSpinner)`
  margin-bottom: ${spacing.lg};
`;

export const SplashScreen = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete?.();
    }, 2000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <SplashContainer>
      <Logo>♻️</Logo>
      <LogoText>SmartTrash</LogoText>
      <Tagline>Clean Accra, One Pickup at a Time</Tagline>
      <LoadingSpinner />
    </SplashContainer>
  );
};
