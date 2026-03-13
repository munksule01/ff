import React from 'react';
import styled from 'styled-components';
import { colors } from '../../styles/colors';
import { spacing } from '../../styles/spacing';
import { typography } from '../../styles/typography';

const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  width: 100%;
`;

const InputLabel = styled.label`
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.medium};
  color: ${colors.darkGray};
`;

const InputWrapper = styled.div`
  display: flex;
  align-items: center;
  background-color: ${colors.white};
  border: 1px solid ${colors.lightGrayAlt};
  border-radius: ${spacing.radius.md};
  padding: 0 ${spacing.md};
  transition: all 200ms ease-in-out;
  gap: ${spacing.sm};

  &:focus-within {
    border-color: ${colors.primary};
    box-shadow: 0 0 0 3px rgba(50, 179, 74, 0.1);
  }

  &.error {
    border-color: ${colors.error};
  }

  &.error:focus-within {
    box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
  }
`;

const CountryCodeSelect = styled.select`
  background-color: transparent;
  border: none;
  outline: none;
  font-size: ${typography.fontSize.lg};
  font-weight: ${typography.fontWeight.medium};
  color: ${colors.darkGray};
  cursor: pointer;
  padding: ${spacing.md} 0;
  font-family: ${typography.fontFamily.base};

  &:disabled {
    cursor: not-allowed;
  }
`;

const TextInputWrapper = styled.input`
  flex: 1;
  background-color: transparent;
  border: none;
  outline: none;
  font-size: ${typography.fontSize.lg};
  color: ${colors.darkGray};
  font-family: ${typography.fontFamily.base};
  padding: ${spacing.md} 0;

  &::placeholder {
    color: ${colors.placeholder};
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
`;

const ErrorText = styled.span`
  font-size: ${typography.fontSize.sm};
  color: ${colors.error};
  margin-top: ${spacing.xs};
`;

const HelpText = styled.span`
  font-size: ${typography.fontSize.sm};
  color: ${colors.mediumGray};
  margin-top: ${spacing.xs};
`;

// Phone Input Component
export const PhoneInput = ({
  label,
  value,
  onChange,
  error,
  disabled,
  countryCode = '+233',
  placeholder = 'XX XXX XXXX',
  required,
}) => {
  return (
    <InputContainer>
      {label && <InputLabel>{label} {required && <span style={{ color: colors.error }}>*</span>}</InputLabel>}
      <InputWrapper className={error ? 'error' : ''}>
        <CountryCodeSelect disabled={disabled}>
          <option>{countryCode}</option>
        </CountryCodeSelect>
        <TextInputWrapper
          type="tel"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          maxLength="10"
          inputMode="tel"
        />
      </InputWrapper>
      {error && <ErrorText>{error}</ErrorText>}
      {!error && <HelpText>Message and data rates may apply</HelpText>}
    </InputContainer>
  );
};

// OTP Input Component (6 digits)
const OTPContainer = styled.div`
  display: flex;
  gap: ${spacing.sm};
  justify-content: center;
  margin: ${spacing.lg} 0;
`;

const OTPBox = styled.input`
  width: 48px;
  height: 56px;
  border: 2px solid ${colors.lightGrayAlt};
  border-radius: ${spacing.radius.md};
  font-size: ${typography.fontSize['2xl']};
  font-weight: ${typography.fontWeight.bold};
  text-align: center;
  color: ${colors.darkGray};
  font-family: ${typography.fontFamily.mono};
  caret-color: ${colors.primary};
  transition: all 200ms ease-in-out;
  background-color: ${colors.white};

  &:focus {
    border-color: ${colors.primary};
    outline: none;
    box-shadow: 0 0 0 3px rgba(50, 179, 74, 0.1);
  }

  &:disabled {
    background-color: ${colors.lightGray};
    cursor: not-allowed;
  }

  &.error {
    border-color: ${colors.error};
    animation: shake 0.3s ease-in-out;
  }

  &.error:focus {
    box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
  }

  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
  }

  @media (max-width: 768px) {
    width: 44px;
    height: 52px;
    font-size: ${typography.fontSize.xl};
  }
`;

export const OTPInput = ({ values = ['', '', '', '', '', ''], onChange, disabled, error, onComplete }) => {
  const handleChange = (index, value) => {
    // Only accept digits
    if (!/^\d*$/.test(value)) return;

    const newValues = [...values];
    newValues[index] = value.slice(-1); // Keep only last digit

    onChange(newValues);

    // Auto-focus next input
    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }

    // Check if all filled
    if (newValues.every(v => v !== '')) {
      onComplete?.(newValues.join(''));
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !values[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`)?.focus();
    } else if (e.key === 'Backspace') {
      e.preventDefault();
      const newValues = [...values];
      newValues[index] = '';
      onChange(newValues);
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const paste = (e.clipboardData || window.clipboardData).getData('text');
    const digits = paste.replace(/\D/g, '').slice(0, 6).split('');
    const newValues = [...values];
    digits.forEach((digit, idx) => {
      newValues[idx] = digit;
    });
    onChange(newValues);

    if (digits.length === 6) {
      onComplete?.(digits.join(''));
    }
  };

  return (
    <div>
      <OTPContainer>
        {values.map((value, index) => (
          <OTPBox
            key={index}
            id={`otp-${index}`}
            type="text"
            inputMode="numeric"
            maxLength="1"
            value={value}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            disabled={disabled}
            className={error ? 'error' : ''}
          />
        ))}
      </OTPContainer>
      {error && <ErrorText style={{ textAlign: 'center' }}>{error}</ErrorText>}
    </div>
  );
};

// Generic Text Input
export const TextInput = ({
  label,
  value,
  onChange,
  error,
  disabled,
  type = 'text',
  placeholder,
  required,
  helpText,
  maxLength,
}) => (
  <InputContainer>
    {label && <InputLabel>{label} {required && <span style={{ color: colors.error }}>*</span>}</InputLabel>}
    <InputWrapper className={error ? 'error' : ''}>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        maxLength={maxLength}
        style={{
          flex: 1,
          background: 'transparent',
          border: 'none',
          outline: 'none',
          fontSize: typography.fontSize.lg,
          color: colors.darkGray,
          fontFamily: typography.fontFamily.base,
          padding: `${spacing.md} 0`,
        }}
      />
    </InputWrapper>
    {error && <ErrorText>{error}</ErrorText>}
    {!error && helpText && <HelpText>{helpText}</HelpText>}
  </InputContainer>
);

// Search/Location Input
const SearchInputWrapper = styled.div`
  position: relative;
  width: 100%;
`;

const SearchWrapper = styled.div`
  display: flex;
  align-items: center;
  background-color: ${colors.white};
  border: 1px solid ${colors.lightGrayAlt};
  border-radius: ${spacing.radius.lg};
  padding: 0 ${spacing.md};
  gap: ${spacing.sm};
  transition: all 200ms ease-in-out;

  &:focus-within {
    border-color: ${colors.primary};
    box-shadow: 0 0 0 3px rgba(50, 179, 74, 0.1);
  }
`;

const SearchInput = styled.input`
  flex: 1;
  background-color: transparent;
  border: none;
  outline: none;
  font-size: ${typography.fontSize.lg};
  color: ${colors.darkGray};
  font-family: ${typography.fontFamily.base};
  padding: ${spacing.md} 0;

  &::placeholder {
    color: ${colors.placeholder};
  }
`;

export const LocationInput = ({ value, onChange, placeholder = '📍 Enter location', onFocus }) => (
  <SearchInputWrapper>
    <SearchWrapper>
      <SearchInput
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        onFocus={onFocus}
      />
    </SearchWrapper>
  </SearchInputWrapper>
);
