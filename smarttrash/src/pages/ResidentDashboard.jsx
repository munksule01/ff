import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { colors } from '../styles/colors';
import { spacing } from '../styles/spacing';
import { PageContainer, PageHeader, PageContent, MapContainer } from '../components/Layout';
import { FloatingActionButton } from '../components/buttons/IconButton';

const HeaderTop = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${spacing.md};
`;

const Greeting = styled.h2`
  font-size: 20px;
  font-weight: 700;
  color: ${colors.darkGray};
  margin: 0;
`;

const ProfileIcon = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: ${colors.lightGray};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  cursor: pointer;
`;

const LocationBar = styled.button`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  padding: ${spacing.sm} ${spacing.md};
  background-color: ${colors.lightGray};
  border: 1px solid ${colors.lightGrayAlt};
  border-radius: ${spacing.radius.md};
  cursor: pointer;
  transition: all 200ms ease-in-out;
  width: 100%;
  color: ${colors.darkGray};
  font-size: 14px;
  font-weight: 500;

  &:hover {
    background-color: ${colors.white};
    border-color: ${colors.primary};
  }

  &:active {
    transform: scale(0.98);
  }
`;

const NearbyCollectorsCard = styled.div`
  background-color: ${colors.white};
  border-radius: ${spacing.radius.lg};
  padding: ${spacing.md};
  box-shadow: 0px 2px 8px rgba(0, 0, 0, 0.1);
  margin-top: ${spacing.md};
`;

const NearbyTitle = styled.h3`
  font-size: 14px;
  font-weight: 600;
  color: ${colors.primary};
  margin: 0 0 ${spacing.sm} 0;
`;

const NearbyMessage = styled.p`
  font-size: 16px;
  font-weight: 600;
  color: ${colors.darkGray};
  margin: 0;
`;

const RecentPickupsSection = styled.div`
  margin-top: ${spacing.xl};
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${spacing.md};
`;

const SectionTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: ${colors.darkGray};
  margin: 0;
`;

const ViewAllLink = styled.button`
  background: none;
  border: none;
  color: ${colors.primary};
  cursor: pointer;
  font-size: 13px;
  font-weight: 600;
  padding: 0;
`;

const RecentPickupCard = styled.div`
  display: flex;
  gap: ${spacing.md};
  padding: ${spacing.md};
  background-color: ${colors.white};
  border-radius: ${spacing.radius.md};
  margin-bottom: ${spacing.md};
  border: 1px solid ${colors.lightGrayAlt};
`;

const PickupImage = styled.div`
  width: 60px;
  height: 60px;
  border-radius: ${spacing.radius.md};
  background-color: ${colors.lightGray};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  flex-shrink: 0;
`;

const PickupInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const PickupTitle = styled.p`
  font-size: 14px;
  font-weight: 600;
  color: ${colors.darkGray};
  margin: 0 0 ${spacing.xs} 0;
`;

const PickupSubtitle = styled.p`
  font-size: 12px;
  color: ${colors.mediumGray};
  margin: 0;
`;

const PickupPrice = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: ${colors.primary};
`;

const BottomTabBar = styled.div`
  display: flex;
  gap: ${spacing.md};
  padding: ${spacing.md} ${spacing.lg};
  padding-bottom: max(${spacing.lg}, env(safe-area-inset-bottom));
  border-top: 1px solid ${colors.lightGrayAlt};
  background-color: ${colors.white};
  justify-content: space-around;
`;

const TabItem = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  background: none;
  border: none;
  cursor: pointer;
  color: ${props => props.active ? colors.primary : colors.mediumGray};
  transition: color 200ms ease-in-out;
  font-size: 10px;
  font-weight: 500;

  svg {
    font-size: 24px;
  }
`;

function ResidentDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('home');
  const [userData] = useState(() => {
    const data = localStorage.getItem('userData');
    return data ? JSON.parse(data) : {};
  });

  const recentPickups = [
    { id: 1, type: '🗑️ Household', date: '3 days ago', amount: '₵25' },
    { id: 2, type: '♻️ Recyclables', date: '1 week ago', amount: '₵30' },
  ];

  return (
    <PageContainer>
      <PageHeader style={{ borderBottom: 'none', paddingBottom: 0 }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: spacing.md }}>
          <HeaderTop>
            <Greeting>Hello, {userData.name || 'Ama'}! 👋</Greeting>
            <ProfileIcon onClick={() => navigate('/profile')}>👤</ProfileIcon>
          </HeaderTop>

          <LocationBar>
            📍 {userData.address || 'Madina, near the market'}
          </LocationBar>

          <MapContainer height="40vh" />

           <NearbyCollectorsCard>
            <NearbyTitle>🟢 ACTIVE NOW</NearbyTitle>
            <NearbyMessage>3 collectors near you</NearbyMessage>
          </NearbyCollectorsCard>
        </div>
      </PageHeader>

      <PageContent style={{ paddingTop: 0 }}>
        <RecentPickupsSection>
          <SectionHeader>
            <SectionTitle>Recent pickups</SectionTitle>
            <ViewAllLink>View all</ViewAllLink>
          </SectionHeader>

          {recentPickups.map(pickup => (
            <RecentPickupCard key={pickup.id}>
              <PickupImage>{pickup.type.split(' ')[0]}</PickupImage>
              <PickupInfo>
                <div>
                  <PickupTitle>{pickup.type}</PickupTitle>
                  <PickupSubtitle>{pickup.date}</PickupSubtitle>
                </div>
              </PickupInfo>
              <PickupPrice>{pickup.amount}</PickupPrice>
            </RecentPickupCard>
          ))}
        </RecentPickupsSection>
      </PageContent>

      {/* Floating Action Button */}
      <FloatingActionButton
        icon={() => <span style={{ fontSize: '24px' }}>📸</span>}
        onClick={() => navigate('/resident/request-pickup')}
      />

      {/* Bottom Tab Bar */}
      <BottomTabBar>
        <TabItem active={activeTab === 'home'} onClick={() => setActiveTab('home')}>
          <span>🏠</span>
          Home
        </TabItem>
        <TabItem active={activeTab === 'requests'} onClick={() => { setActiveTab('requests'); navigate('/requests'); }}>
          <span>📋</span>
          Requests
        </TabItem>
        <TabItem active={activeTab === 'profile'} onClick={() => { setActiveTab('profile'); navigate('/profile'); }}>
          <span>👤</span>
          Profile
        </TabItem>
      </BottomTabBar>
    </PageContainer>
  );
}

export default ResidentDashboard;
