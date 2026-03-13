import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { colors } from '../styles/colors';
import { spacing } from '../styles/spacing';
import { PageContainer, PageHeader, PageContent, PageFooter } from '../components/Layout';
import { OTPInput } from '../components/inputs/Input';
import { PrimaryButton, TextButton } from '../components/buttons/Button';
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

const PhoneDisplay = styled.p`
  font-size: 13px;
  color: ${colors.mediumGray};
  margin: 0;
  margin-top: ${spacing.xs};
`;

const OTPDescription = styled.p`
  font-size: 14px;
  color: ${colors.mediumGray};
  text-align: center;
  margin-bottom: ${spacing.xl};
  line-height: 1.5;
`;

const TimerContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: ${spacing.sm};
  margin-top: ${spacing.lg};
  margin-bottom: ${spacing.lg};
`;

const Timer = styled.span`
  font-size: 13px;
  color: ${colors.mediumGray};
`;

const ResendLink = styled.button`
  background: none;
  border: none;
  color: ${colors.primary};
  cursor: pointer;
  font-size: 13px;
  font-weight: 600;
  padding: 0;
  text-decoration: none;
  transition: color 200ms ease-in-out;

  &:hover {
    color: ${colors.primaryDark};
  }

  &:disabled {
    color: ${colors.placeholder};
    cursor: not-allowed;
  }
`;

const EditNumberButton = styled.button`
  background: none;
  border: none;
  color: ${colors.primary};
  cursor: pointer;
  font-size: 13px;
  font-weight: 600;
  padding: 0;
  margin-top: ${spacing.md};
  text-decoration: none;
  transition: color 200ms ease-in-out;
  display: block;
  margin-left: auto;
  margin-right: auto;

  &:hover {
    color: ${colors.primaryDark};
  }
`;

export const OTPVerification = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const phone = location.state?.phone || localStorage.getItem('userPhone') || '';

  const [otpValues, setOtpValues] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);

  // Timer countdown
  useEffect(() => {
    if (timer > 0) {
      const timeout = setTimeout(() => setTimer(timer - 1), 1000);
      return () => clearTimeout(timeout);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  const handleOTPComplete = async () => {
    setError('');
    setLoading(true);

    try {
      // TODO: Call backend API to verify OTP
      // For now, just navigate based on user type
      const userType = localStorage.getItem('userType');
      
      if (userType === 'resident') {
        navigate('/resident/dashboard');
      } else {
        navigate('/collector/dashboard');
      }
    } catch {
      setError('Invalid OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setCanResend(false);
    setTimer(60);
    setOtpValues(['', '', '', '', '', '']);
    setError('');

    try {
      // TODO: Call backend API to resend OTP
      console.log('Resending OTP to', phone);
    } catch {
      setError('Failed to resend OTP');
    }
  };

  const formattedPhone = phone.replace(/(\d{3})(\d{3})(\d{4})/, (match, p1, p2, p3) => `${p1} ${p2} ${p3}`);

  return (
    <PageContainer>
      <PageHeader>
        <IconButton
          icon={() => <span>←</span>}
          onClick={() => navigate(-1)}
        />
        <HeaderContent>
          <Title>Verify your number</Title>
          <Subtitle>Enter the code we sent</Subtitle>
          <PhoneDisplay>{formattedPhone}</PhoneDisplay>
        </HeaderContent>
      </PageHeader>

      <PageContent>
        <OTPDescription>
          We sent a 6-digit code to your phone. It may take a few moments to arrive.
        </OTPDescription>

        <OTPInput
          values={otpValues}
          onChange={setOtpValues}
          onComplete={handleOTPComplete}
          disabled={loading}
          error={error}
        />

        <TimerContainer>
          {!canResend ? (
            <>
              <Timer>Didn't receive code?</Timer>
              <Timer>Resend in {timer}s</Timer>
            </>
          ) : (
            <>
              <Timer>Didn't receive code?</Timer>
              <ResendLink onClick={handleResend}>Resend</ResendLink>
            </>
          )}
        </TimerContainer>

        <EditNumberButton onClick={() => navigate(-1)}>
          Edit phone number
        </EditNumberButton>
      </PageContent>

      <PageFooter>
        <PrimaryButton
          onClick={() => {
            const otp = otpValues.join('');
            if (otp.length === 6) {
              handleOTPComplete(otp);
            } else {
              setError('Please enter all 6 digits');
            }
          }}
          disabled={loading || otpValues.some(v => !v)}
          style={{ width: '100%' }}
        >
          {loading ? 'Verifying...' : 'Verify'}
        </PrimaryButton>
      </PageFooter>
    </PageContainer>
  );
};
