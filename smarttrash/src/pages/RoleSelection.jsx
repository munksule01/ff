import React from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { colors } from '../styles/colors';
import { spacing } from '../styles/spacing';
import { PageContainer, PageContent } from '../components/Layout';

const RoleSelectionContainer = styled(PageContent)`
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: ${spacing.lg};
`;

const Title = styled.h1`
  font-size: 28px;
  font-weight: 700;
  color: ${colors.darkGray};
  margin-bottom: ${spacing.sm};
  text-align: center;
`;

const Subtitle = styled.p`
  font-size: 14px;
  color: ${colors.mediumGray};
  text-align: center;
  margin-bottom: ${spacing.xl};
`;

const RoleCardsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
`;

const RoleCard = styled.button`
  padding: ${spacing.xl};
  border-radius: ${spacing.radius.lg};
  border: none;
  cursor: pointer;
  transition: all 200ms ease-in-out;
  text-align: center;
  flex: 1;
  background: linear-gradient(135deg, ${props => props.color}dd 0%, ${props => props.color} 100%);
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.1);

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0px 8px 20px rgba(0, 0, 0, 0.15);
  }

  &:active {
    transform: translateY(-2px);
  }
`;

const RoleIcon = styled.div`
  font-size: 48px;
  margin-bottom: ${spacing.md};
`;

const RoleTitle = styled.h2`
  font-size: 20px;
  font-weight: 700;
  color: ${colors.white};
  margin-bottom: ${spacing.sm};
`;

const RoleDescription = styled.p`
  font-size: 14px;
  color: rgba(255, 255, 255, 0.9);
  margin: 0;
`;

export const RoleSelection = () => {
  const navigate = useNavigate();

  return (
    <PageContainer>
      <RoleSelectionContainer>
        <Title>Welcome to SmartTrash</Title>
        <Subtitle>Choose how you want to use the app</Subtitle>

        <RoleCardsContainer>
          <RoleCard
            color={colors.primary}
            onClick={() => navigate('/resident-signup')}
          >
            <RoleIcon>🏠</RoleIcon>
            <RoleTitle>I need pickup</RoleTitle>
            <RoleDescription>Request waste collection from your home</RoleDescription>
          </RoleCard>

          <RoleCard
            color={colors.secondary}
            onClick={() => navigate('/collector-signup')}
          >
            <RoleIcon>🚚</RoleIcon>
            <RoleTitle>I collect waste</RoleTitle>
            <RoleDescription>Find jobs and earn money</RoleDescription>
          </RoleCard>
        </RoleCardsContainer>
      </RoleSelectionContainer>
    </PageContainer>
  );
};
