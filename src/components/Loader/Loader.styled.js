import styled, { keyframes } from "styled-components";

const rotate = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

const dash = keyframes`
  0% {
    stroke-dasharray: 1, 150;
    stroke-dashoffset: 0;
  }
  50% {
    stroke-dasharray: 90, 150;
    stroke-dashoffset: -35;
  }
  100% {
    stroke-dasharray: 90, 150;
    stroke-dashoffset: -124;
  }
`;

const bounce = keyframes`
  0%, 80%, 100% {
    transform: translateY(0);
    opacity: 0.55;
  }
  40% {
    transform: translateY(-4px);
    opacity: 1;
  }
`;

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const SIZES = {
  small: { ring: 22, stroke: 2.5 },
  medium: { ring: 48, stroke: 4 },
  large: { ring: 72, stroke: 5 },
};

export const LoaderWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  min-height: ${(props) => (props.$inline ? "auto" : "320px")};
  padding: ${(props) => (props.$inline ? "0" : "40px 20px")};
  animation: ${fadeIn} 200ms ease-out;
`;

export const RingSpinner = styled.svg`
  width: ${(props) => SIZES[props.$size]?.ring ?? SIZES.medium.ring}px;
  height: ${(props) => SIZES[props.$size]?.ring ?? SIZES.medium.ring}px;
  animation: ${rotate} 1.6s linear infinite;

  circle {
    fill: none;
    stroke-width: ${(props) => SIZES[props.$size]?.stroke ?? SIZES.medium.stroke};
  }

  .track {
    stroke: ${(props) => props.theme.colors.lightGray};
    opacity: 0.5;
  }

  .indicator {
    stroke: ${(props) => props.theme.colors.primary};
    stroke-linecap: round;
    animation: ${dash} 1.4s ease-in-out infinite;
  }
`;

export const LoaderText = styled.p`
  font-size: 15px;
  font-weight: ${(props) => props.theme.typography.fontWeight.medium};
  color: ${(props) => props.theme.colors.gray};
  text-align: center;
  animation: ${fadeIn} 300ms ease-out;
`;

export const DotsLoader = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-left: ${(props) => (props.$withText ? "8px" : "0")};

  span {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background-color: ${(props) =>
      props.$color === "primary"
        ? props.theme.colors.primary
        : props.theme.colors.white};
    animation: ${bounce} 1.2s infinite ease-in-out;

    &:nth-child(2) {
      animation-delay: 0.15s;
    }

    &:nth-child(3) {
      animation-delay: 0.3s;
    }
  }
`;
