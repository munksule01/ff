import React from 'react';
import styled from 'styled-components';
import { colors } from '../../styles/colors';
import { spacing, shadows } from '../../styles/spacing';
import { typography } from '../../styles/typography';

const CardContainer = styled.div`
  background-color: ${colors.white};
  border-radius: ${spacing.radius.lg};
  box-shadow: ${shadows.md};
  overflow: hidden;
  transition: all 200ms ease-in-out;

  &:hover {
    box-shadow: ${shadows.lg};
  }
`;

// Job Card - Collector's job list
const JobCardStyle = styled(CardContainer)`
  display: flex;
  gap: ${spacing.md};
  padding: ${spacing.md};
  cursor: pointer;
  position: relative;

  &:active {
    transform: translateY(2px);
  }
`;

const JobPhoto = styled.img`
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: ${spacing.radius.md};
  flex-shrink: 0;
  background-color: ${colors.lightGray};
`;

const JobInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-width: 0;
`;

const JobTitle = styled.h3`
  font-size: ${typography.fontSize.lg};
  font-weight: ${typography.fontWeight.semibold};
  color: ${colors.darkGray};
  margin-bottom: ${spacing.xs};
`;

const JobDistance = styled.div`
  font-size: ${typography.fontSize.sm};
  color: ${colors.mediumGray};
  display: flex;
  align-items: center;
  gap: ${spacing.xs};
`;

const JobType = styled.span`
  font-size: ${typography.fontSize.sm};
  color: ${colors.primary};
  font-weight: ${typography.fontWeight.medium};
`;

const JobPrice = styled.div`
  text-align: right;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: ${spacing.xs};
`;

const PriceText = styled.span`
  font-size: ${typography.fontSize.xl};
  font-weight: ${typography.fontWeight.bold};
  color: ${colors.primary};
`;

const AcceptButton = styled.button`
  background-color: ${colors.primary};
  color: ${colors.white};
  border: none;
  border-radius: ${spacing.radius.full};
  padding: ${spacing.sm} ${spacing.lg};
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.semibold};
  cursor: pointer;
  transition: all 200ms ease-in-out;

  &:hover {
    background-color: ${colors.primaryDark};
    transform: scale(1.02);
  }

  &:active {
    transform: scale(0.98);
  }
`;

export const JobCard = ({ photoUrl, title, distance, wasteType, price, onAccept }) => (
  <JobCardStyle onClick={onAccept}>
    <JobPhoto src={photoUrl} alt={title} />
    <JobInfo>
      <div>
        <JobTitle>{title}</JobTitle>
        <JobDistance>📍 {distance} · {wasteType && <JobType>{wasteType}</JobType>}</JobDistance>
      </div>
    </JobInfo>
    <JobPrice>
      <PriceText>₵{price}</PriceText>
      <AcceptButton onClick={(e) => { e.stopPropagation(); onAccept?.(); }}>
        ACCEPT
      </AcceptButton>
    </JobPrice>
  </JobCardStyle>
);

// Collector Card - Profile/assigned collector
const CollectorCardStyle = styled(CardContainer)`
  padding: ${spacing.lg};
  text-align: center;
`;

const CollectorPhoto = styled.img`
  width: 80px;
  height: 80px;
  border-radius: ${spacing.radius.circle};
  object-fit: cover;
  margin: 0 auto ${spacing.md};
  background-color: ${colors.lightGray};
`;

const CollectorName = styled.h3`
  font-size: ${typography.fontSize.lg};
  font-weight: ${typography.fontWeight.semibold};
  color: ${colors.darkGray};
  margin-bottom: ${spacing.xs};
`;

const Rating = styled.div`
  font-size: ${typography.fontSize.sm};
  color: ${colors.mediumGray};
  margin-bottom: ${spacing.md};

  strong {
    color: ${colors.darkGray};
    font-weight: ${typography.fontWeight.semibold};
  }
`;

const VehicleInfo = styled.div`
  font-size: ${typography.fontSize.sm};
  color: ${colors.mediumGray};
  margin-bottom: ${spacing.lg};
`;

const ETA = styled.div`
  font-size: ${typography.fontSize['3xl']};
  font-weight: ${typography.fontWeight.bold};
  color: ${colors.primary};
  margin-bottom: ${spacing.sm};
`;

const ETALabel = styled.p`
  font-size: ${typography.fontSize.sm};
  color: ${colors.mediumGray};
`;

export const CollectorCard = ({ name, rating, vehicle, vehicleNumber, eta, photoUrl }) => (
  <CollectorCardStyle>
    {photoUrl && <CollectorPhoto src={photoUrl} alt={name} />}
    <CollectorName>{name}</CollectorName>
    <Rating>
      ⭐ {rating} rating
    </Rating>
    <VehicleInfo>
      {vehicle} · {vehicleNumber}
    </VehicleInfo>
    <ETA>{eta} min</ETA>
    <ETALabel>away</ETALabel>
  </CollectorCardStyle>
);

// Summary Card - General info card
const SummaryCardStyle = styled(CardContainer)`
  padding: ${spacing.lg};
`;

const SummaryTitle = styled.h3`
  font-size: ${typography.fontSize.lg};
  font-weight: ${typography.fontWeight.semibold};
  color: ${colors.darkGray};
  margin-bottom: ${spacing.md};
`;

const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${spacing.sm} 0;
  border-bottom: 1px solid ${colors.lightGrayAlt};

  &:last-child {
    border-bottom: none;
  }
`;

const SummaryLabel = styled.span`
  font-size: ${typography.fontSize.sm};
  color: ${colors.mediumGray};
`;

const SummaryValue = styled.span`
  font-size: ${typography.fontSize.lg};
  font-weight: ${typography.fontWeight.semibold};
  color: ${colors.darkGray};
`;

export const SummaryCard = ({ title, rows }) => (
  <SummaryCardStyle>
    {title && <SummaryTitle>{title}</SummaryTitle>}
    {rows.map((row, idx) => (
      <SummaryRow key={idx}>
        <SummaryLabel>{row.label}</SummaryLabel>
        <SummaryValue>{row.value}</SummaryValue>
      </SummaryRow>
    ))}
  </SummaryCardStyle>
);

// Status Card
const StatusCardStyle = styled(CardContainer)`
  padding: ${spacing.lg};
  background: linear-gradient(135deg, ${colors.primary}20 0%, ${colors.primary}10 100%);
  border-left: 4px solid ${colors.primary};
`;

const StatusIcon = styled.div`
  font-size: 32px;
  margin-bottom: ${spacing.md};
`;

const StatusTitle = styled.h3`
  font-size: ${typography.fontSize.lg};
  font-weight: ${typography.fontWeight.semibold};
  color: ${colors.primary};
  margin-bottom: ${spacing.sm};
`;

const StatusMessage = styled.p`
  font-size: ${typography.fontSize.sm};
  color: ${colors.mediumGray};
`;

export const StatusCard = ({ icon, title, message, variant = 'success' }) => {
  const variantColors = {
    success: colors.success,
    warning: colors.warning,
    error: colors.error,
    info: colors.info,
  };

  return (
    <StatusCardStyle style={{ borderLeftColor: variantColors[variant], background: `${variantColors[variant]}15` }}>
      <StatusIcon>{icon}</StatusIcon>
      <StatusTitle style={{ color: variantColors[variant] }}>{title}</StatusTitle>
      <StatusMessage>{message}</StatusMessage>
    </StatusCardStyle>
  );
};
