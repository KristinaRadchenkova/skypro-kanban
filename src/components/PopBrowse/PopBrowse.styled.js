import styled, { css } from "styled-components";

export const PopBrowseContainer = styled.div`
  display: block;
  width: 100%;
  min-width: 375px;
  height: 100%;
  min-height: 100vh;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 7;
  pointer-events: none;

  @media screen and (max-width: 660px) {
    top: 70px;
  }
`;

export const PopBrowseWrapper = styled.div`
  width: 100%;
  height: 100%;
  min-height: 100vh;
  padding: 0 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: transparent;
  pointer-events: none;

  @media screen and (max-width: 660px) {
    padding: 0;
    justify-content: flex-start;
  }
`;

export const PopBrowseBlock = styled.div`
  display: block;
  margin: 0 auto;
  background-color: ${(props) => props.theme.colors.surface};
  max-width: 630px;
  width: 100%;
  padding: 40px 30px 38px;
  border-radius: 10px;
  border: 0.7px solid ${(props) => props.theme.colors.lightGray};
  position: relative;
  pointer-events: auto;
  box-shadow: 0px 10px 39px 0px ${(props) => props.theme.colors.shadow};

  @media screen and (max-width: 660px) {
    border-radius: 0;
  }

  @media screen and (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    padding: 20px 16px 32px;
  }
`;

export const PopBrowseContent = styled.div`
  display: block;
  text-align: left;
`;

export const PopBrowseTopBlock = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
`;

export const PopBrowseTitle = styled.h3`
  color: ${(props) => props.theme.colors.black};
  font-size: 20px;
  font-weight: 600;
  line-height: 24px;
`;

export const CategoryBadge = styled.div`
  display: inline-block;
  width: auto;
  height: 30px;
  padding: 8px 20px;
  border-radius: 24px;

  ${(props) => {
    switch (props.$color) {
      case "orange":
        return css`
          background-color: ${(props) => props.theme.colors.orangeLight};
          color: ${(props) => props.theme.colors.orange};
        `;
      case "green":
        return css`
          background-color: ${(props) => props.theme.colors.greenLight};
          color: ${(props) => props.theme.colors.green};
        `;
      case "purple":
        return css`
          background-color: ${(props) => props.theme.colors.purpleLight};
          color: ${(props) => props.theme.colors.purple};
        `;
      default:
        return css`
          background-color: ${(props) => props.theme.colors.orangeLight};
          color: ${(props) => props.theme.colors.orange};
        `;
    }
  }}

  font-size: 14px;
  font-weight: 600;
  line-height: 14px;
  white-space: nowrap;
`;

export const StatusSection = styled.div`
  margin-bottom: 24px;
`;

export const SectionLabel = styled.p`
  margin-bottom: 14px;
  color: ${(props) => props.theme.colors.black};
  font-size: 14px;
  font-weight: 600;
  line-height: 1;
`;

export const StatusList = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: flex-start;
  gap: 8px;
`;

export const StatusItem = styled.div`
  border-radius: 24px;
  padding: 11px 14px 10px;
  background-color: ${(props) => (props.$isActive ? props.theme.colors.gray : props.theme.colors.inputBackground)};
  color: ${(props) =>
    props.$isActive ? props.theme.colors.white : props.theme.colors.gray};
  font-size: 14px;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  cursor: ${(props) => (props.$isClickable ? "pointer" : "default")};
  transition: all 0.2s;
  display: inline-block;

  &:hover {
    background-color: ${(props) =>
      props.$isClickable
        ? props.$isActive
          ? props.theme.colors.gray
          : props.theme.colors.lightGray
        : props.$isActive
          ? props.theme.colors.gray
          : props.theme.colors.inputBackground};
  }
`;

export const ContentSection = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-top: 15px;

  @media screen and (max-width: 660px) {
    display: block;
  }
`;

export const DescriptionSection = styled.div`
  max-width: 370px;
  width: 100%;
  margin-bottom: 20px;

  @media screen and (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    max-width: 100%;
  }
`;

export const DescriptionText = styled.p`
  width: 100%;
  padding: 14px;
  background: ${(props) => props.theme.colors.inputBackground};
  border: 0.7px solid
    ${(props) =>
      props.$hasError ? props.theme.colors.danger : props.theme.colors.border};
  border-radius: ${(props) => props.theme.borderRadius.medium};
  font-size: 14px;
  line-height: 1.4;
  letter-spacing: -0.14px;
  margin-top: 14px;
  min-height: 200px;
  color: ${(props) => props.theme.colors.black};
`;

export const CalendarSection = styled.div`
  margin-left: 20px;
  min-width: 182px;

  @media screen and (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    margin-left: 0;
    margin-top: 20px;
    min-width: 100%;
  }
`;

export const Footer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 20px;
  gap: 8px;

  @media screen and (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    flex-direction: column;
    gap: 10px;
  }
`;

export const ButtonGroupLeft = styled.div`
  display: flex;
  gap: 8px;

  @media screen and (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    width: 100%;
    flex-direction: column;
  }
`;

export const OutlineButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 30px;
  padding: 0 14px;
  border-radius: 4px;
  background-color: transparent;
  border: 0.7px solid ${(props) => props.theme.colors.primary};
  font-size: 14px;
  font-weight: 500;
  line-height: 1;
  color: ${(props) => props.theme.colors.primary};
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;

  &:hover {
    background-color: ${(props) => props.theme.colors.primaryHover};
    border-color: ${(props) => props.theme.colors.primaryHover};
    color: ${(props) => props.theme.colors.white};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  @media screen and (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    flex: 1;
    height: 40px;
    white-space: normal;
  }
`;

export const PrimaryButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 30px;
  padding: 0 14px;
  border-radius: 4px;
  background-color: ${(props) => props.theme.colors.primary};
  border: none;
  font-size: 14px;
  font-weight: 500;
  line-height: 1;
  color: ${(props) => props.theme.colors.white};
  cursor: pointer;
  transition: background-color 0.2s;
  white-space: nowrap;

  &:hover {
    background-color: ${(props) => props.theme.colors.primaryHover};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  @media screen and (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    width: 100%;
    height: 40px;
  }
`;

export const FormBrowseTextarea = styled.textarea`
  width: 100%;
  padding: 14px;
  background: ${(props) => props.theme.colors.inputBackground};
  border: 0.7px solid
    ${(props) =>
      props.$hasError ? props.theme.colors.danger : props.theme.colors.border};
  border-radius: ${(props) => props.theme.borderRadius.medium};
  font-size: 14px;
  line-height: 1.4;
  letter-spacing: -0.14px;
  margin-top: 14px;
  min-height: 200px;
  color: ${(props) => props.theme.colors.black};
  resize: vertical;
  font-family: inherit;

  &:focus {
    outline: none;
    border-color: ${(props) => props.theme.colors.primary};
  }
`;

export const ErrorMessage = styled.div`
  background-color: ${(props) => props.theme.colors.dangerLight};
  color: ${(props) => props.theme.colors.danger};
  padding: 10px;
  border-radius: ${(props) => props.theme.borderRadius.small};
  margin-bottom: 20px;
  font-size: 14px;
  text-align: center;
`;

export const FieldError = styled.span`
  margin-top: 6px;
  font-size: 12px;
  color: ${(props) => props.theme.colors.danger};
`;
