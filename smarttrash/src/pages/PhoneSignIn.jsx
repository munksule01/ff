import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { colors } from '../styles/colors';
import { spacing } from '../styles/spacing';
import { PageContainer, PageHeader, PageContent, PageFooter } from '../components/Layout';
import { PhoneInput } from '../components/inputs/Input';
import { PrimaryButton } from '../components/buttons/Button';
import { IconButton } from '../components/buttons/IconButton';

const HeaderContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  flex: 1;
`;

const Title = styled.h1`
  font-size: 24px;
  font-weight: 700;
  color: ${colors.darkGray};
  margin: 0;
`;

const Subtitle = styled.p`
  font-size: 14px;
  color: ${colors.mediumGray};
  margin: 0;
`;

const TermsText = styled.p`
  font-size: 12px;
  color: ${colors.mediumGray};
  text-align: center;
  padding: 0 ${spacing.lg};
  line-height: 1.6;

  a {
    color: ${colors.primary};
    text-decoration: none;
  }
`;

const Divider = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.md};
  margin: ${spacing.lg} 0;

  &::before,
  &::after {
    content: '';
    flex: 1;
    height: 1px;
    background-color: ${colors.lightGrayAlt};
  }

  span {
    font-size: 12px;
    color: ${colors.mediumGray};
  }
`;

const SocialButtonsContainer = styled.div`
  display: flex;
  gap: ${spacing.md};
  margin-bottom: ${spacing.lg};
`;

const SocialButton = styled.button`
  flex: 1;
  padding: ${spacing.md};
  border: 1px solid ${colors.lightGrayAlt};
  border-radius: ${spacing.radius.md};
  background-color: ${colors.white};
  cursor: pointer;
  transition: all 200ms ease-in-out;
  font-size: 24px;

  &:hover {
    background-color: ${colors.lightGray};
  }

  &:active {
    transform: scale(0.95);
  }
`;

export const PhoneSignIn = ({ userType = 'resident' }) => {
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    setError('');

    // Validate phone
    if (!phone || phone.length < 9) {
      setError('Please enter a valid phone number');
      return;
    }

    setLoading(true);
    try {
      // TODO: Call backend API to send OTP
      // For now, just navigate
      localStorage.setItem('userPhone', `+233${phone}`);
      localStorage.setItem('userType', userType);
      navigate('/otp-verification', { state: { phone: `+233${phone}` } });
    } catch {
      setError('Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageContainer>
      <PageHeader>
        <IconButton
          icon={() => <span>←</span>}
          onClick={() => navigate(-1)}
        />
        <HeaderContent>
          <Title>Get started</Title>
          <Subtitle>Enter your phone number</Subtitle>
        </HeaderContent>
      </PageHeader>

      <PageContent>
        <PhoneInput
          label="Phone number"
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value);
            setError('');
          }}
          error={error}
          disabled={loading}
          required
          placeholder="XX XXX XXXX"
        />

        <Divider>
          <span>OR</span>
        </Divider>

        <SocialButtonsContainer>
          <SocialButton title="Sign in with Google">G</SocialButton>
          <SocialButton title="Sign in with Apple">🍎</SocialButton>
        </SocialButtonsContainer>

        <TermsText>
          By continuing, you agree to our{' '}
          <a href="#terms">Terms of Service</a> and{' '}
          <a href="#privacy">Privacy Policy</a>
        </TermsText>
      </PageContent>

      <PageFooter>
        <PrimaryButton
          onClick={handleContinue}
          disabled={loading || !phone}
          style={{ width: '100%' }}
        >
          {loading ? 'Sending...' : 'Continue'}
        </PrimaryButton>
      </PageFooter>
    </PageContainer>
  );
};
