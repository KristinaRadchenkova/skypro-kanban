import styled, { css, keyframes } from "styled-components";

export const MainContainer = styled.main`
  width: 100%;
  background-color: ${(props) => props.theme.colors.mainBackground};
`;

export const MainBlock = styled.div`
  width: 100%;
  margin: 0 auto;
  padding: 25px 0 49px;

  @media screen and (max-width: ${(props) => props.theme.breakpoints.desktop}) {
    width: 100%;
    margin: 0 auto;
    padding: 40px 0 64px;
  }
`;

export const MainContent = styled.div`
  width: 100%;
  display: flex;

  @media screen and (max-width: ${(props) => props.theme.breakpoints.desktop}) {
    display: block;
  }
`;

export const BoardToolbar = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  max-width: 480px;
  margin-bottom: 8px;
`;

export const SearchIcon = styled.span`
  position: absolute;
  left: 14px;
  font-size: 14px;
  pointer-events: none;
  opacity: 0.75;
`;

export const SearchInput = styled.input`
  width: 100%;
  padding: 12px 40px;
  background: ${(props) => props.theme.colors.surface};
  border: 0.7px solid ${(props) => props.theme.colors.border};
  border-radius: ${(props) => props.theme.borderRadius.medium};
  font-size: 14px;
  color: ${(props) => props.theme.colors.black};
  transition:
    border-color 200ms ease,
    box-shadow 200ms ease;

  &::placeholder {
    color: ${(props) => props.theme.colors.gray};
  }

  &::-webkit-search-cancel-button {
    display: none;
  }

  &:focus {
    border-color: ${(props) => props.theme.colors.primary};
    box-shadow: 0 0 0 3px ${(props) => props.theme.colors.primaryLight};
  }
`;

export const SearchClearButton = styled.button`
  position: absolute;
  right: 10px;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: ${(props) => props.theme.borderRadius.circle};
  background: transparent;
  color: ${(props) => props.theme.colors.gray};
  font-size: 12px;

  &:hover {
    background: ${(props) => props.theme.colors.inputBackground};
    color: ${(props) => props.theme.colors.black};
  }
`;

export const BoardHint = styled.p`
  margin-bottom: 10px;
  font-size: 13px;
  color: ${(props) => props.theme.colors.gray};
`;

const shimmer = keyframes`
  0% {
    background-position: -220px 0;
  }
  100% {
    background-position: 220px 0;
  }
`;

const shimmerBackground = (props) => css`
  background-image: linear-gradient(
    90deg,
    ${props.theme.colors.inputBackground} 0%,
    ${props.theme.colors.surface} 50%,
    ${props.theme.colors.inputBackground} 100%
  );
  background-size: 220px 100%;
  animation: ${shimmer} 1.4s ease-in-out infinite;
`;

export const SkeletonGrid = styled.div`
  display: flex;
  gap: 12px;
  width: 100%;

  @media screen and (max-width: ${(props) => props.theme.breakpoints.desktop}) {
    display: block;
  }
`;

export const SkeletonColumn = styled.div`
  width: 20%;
  padding: 0 10px;

  @media screen and (max-width: ${(props) => props.theme.breakpoints.desktop}) {
    width: 100%;
    margin-bottom: 18px;
  }
`;

export const SkeletonTitle = styled.div`
  height: 12px;
  width: 70%;
  margin: 18px 0;
  border-radius: ${(props) => props.theme.borderRadius.small};
  ${(props) => shimmerBackground(props)};
`;

export const SkeletonCard = styled.div`
  height: 130px;
  margin-bottom: 12px;
  padding: 18px 14px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border-radius: ${(props) => props.theme.borderRadius.large};
  background-color: ${(props) => props.theme.colors.surface};
`;

export const SkeletonLine = styled.div`
  height: 10px;
  width: ${(props) => props.$width || "60%"};
  border-radius: ${(props) => props.theme.borderRadius.small};
  ${(props) => shimmerBackground(props)};
`;

export const ErrorContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 400px;
  gap: 20px;
`;

export const ErrorText = styled.p`
  color: ${(props) => props.theme.colors.danger};
  font-size: 16px;
  text-align: center;
`;

export const RetryButton = styled.button`
  padding: 10px 20px;
  background-color: ${(props) => props.theme.colors.primary};
  color: ${(props) => props.theme.colors.white};
  border: none;
  border-radius: ${(props) => props.theme.borderRadius.small};
  cursor: pointer;
  font-size: 14px;

  &:hover {
    background-color: ${(props) => props.theme.colors.primaryHover};
  }
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 60px 20px;
  background-color: ${(props) => props.theme.colors.surface};
  border-radius: ${(props) => props.theme.borderRadius.large};
  width: 100%;
`;

export const EmptyStateIcon = styled.div`
  font-size: 48px;
  margin-bottom: 16px;
`;

export const EmptyStateTitle = styled.p`
  font-size: 18px;
  font-weight: 500;
  margin-bottom: 8px;
  color: ${(props) => props.theme.colors.black};
`;

export const EmptyStateText = styled.p`
  color: ${(props) => props.theme.colors.gray};
  font-size: 14px;
  margin-bottom: 18px;
`;

export const EmptyStateButton = styled.button`
  padding: 10px 24px;
  background-color: ${(props) => props.theme.colors.primary};
  color: ${(props) => props.theme.colors.white};
  border: none;
  border-radius: ${(props) => props.theme.borderRadius.small};
  font-size: 14px;
  font-weight: 500;
  transition: background-color 200ms ease;

  &:hover {
    background-color: ${(props) => props.theme.colors.primaryHover};
  }
`;
