import styled from "styled-components";

export const PopNewCardContainer = styled.div`
  display: block;
  width: 100%;
  min-width: 375px;
  height: 100%;
  min-height: 100vh;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 6;
  pointer-events: none;

  @media screen and (max-width: 660px) {
    top: 70px;
  }
`;

export const PopNewCardWrapper = styled.div`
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

export const PopNewCardBlock = styled.div`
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

export const PopNewCardContent = styled.div`
  display: block;
  text-align: left;
`;

export const PopNewCardTitle = styled.h3`
  color: ${(props) => props.theme.colors.black};
  font-size: 20px;
  font-weight: 600;
  line-height: 24px;
  margin-bottom: 20px;
`;

export const PopNewCardClose = styled.a`
  position: absolute;
  top: 20px;
  right: 30px;
  color: ${(props) => props.theme.colors.gray};
  font-size: 20px;
  text-decoration: none;
  cursor: pointer;

  &:hover {
    color: ${(props) => props.theme.colors.black};
  }
`;

export const PopNewCardWrap = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-top: 15px;

  @media screen and (max-width: 660px) {
    display: block;
  }
`;

export const PopNewCardForm = styled.form`
  max-width: 370px;
  width: 100%;
  margin-bottom: 20px;

  @media screen and (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    max-width: 100%;
  }
`;

export const FormNewBlock = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 14px;
`;

export const FormNewLabel = styled.label`
  color: ${(props) => props.theme.colors.black};
  font-size: 14px;
  font-weight: 600;
  line-height: 1;
  margin-bottom: 14px;
`;

export const FormNewInput = styled.input`
  max-width: 370px;
  width: 100%;
  outline: none;
  padding: 14px;
  background: ${(props) => props.theme.colors.inputBackground};
  border: 0.7px solid
    ${(props) =>
      props.$hasError ? props.theme.colors.danger : props.theme.colors.border};
  border-radius: 8px;
  font-size: 14px;
  line-height: 1;
  letter-spacing: -0.14px;

  &::placeholder {
    font-weight: 400;
    font-size: 14px;
    color: ${(props) => props.theme.colors.gray};
    letter-spacing: -0.14px;
  }

  @media screen and (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    max-width: 100%;
    height: 40px;
  }
`;

export const FormNewTextarea = styled.textarea`
  max-width: 370px;
  width: 100%;
  outline: none;
  padding: 14px;
  background: ${(props) => props.theme.colors.inputBackground};
  border: 0.7px solid
    ${(props) =>
      props.$hasError ? props.theme.colors.danger : props.theme.colors.border};
  border-radius: 8px;
  font-size: 14px;
  line-height: 1;
  letter-spacing: -0.14px;
  margin-top: 14px;
  height: 200px;
  resize: none;

  &::placeholder {
    font-weight: 400;
    font-size: 14px;
    line-height: 1px;
    color: ${(props) => props.theme.colors.gray};
    letter-spacing: -0.14px;
  }

  @media screen and (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    max-width: 100%;
    height: 34px;
  }
`;

export const CategoriesBlock = styled.div`
  margin: 20px 0;
`;

export const CategoriesTitle = styled.p`
  margin-bottom: 14px;
  color: ${(props) => props.theme.colors.black};
  font-size: 14px;
  font-weight: 600;
  line-height: 1;
`;

export const CategoriesThemes = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: flex-start;
  gap: 8px;
`;

export const CategoryTheme = styled.div`
  border-radius: 24px;
  padding: 11px 14px 10px;
  background-color: ${(props) => {
    switch (props.$color) {
      case "orange":
        return props.theme.colors.orangeLight;
      case "green":
        return props.theme.colors.greenLight;
      case "purple":
        return props.theme.colors.purpleLight;
      default:
        return props.theme.colors.orangeLight;
    }
  }};
  color: ${(props) => {
    switch (props.$color) {
      case "orange":
        return props.theme.colors.orange;
      case "green":
        return props.theme.colors.green;
      case "purple":
        return props.theme.colors.purple;
      default:
        return props.theme.colors.orange;
    }
  }};
  font-size: 14px;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  border: ${(props) =>
    props.$isActive ? `2px solid ${props.theme.colors.primary}` : "none"};
  cursor: pointer;

  &:hover {
    opacity: 0.8;
  }
`;

export const Footer = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  margin-top: 20px;

  @media screen and (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    justify-content: stretch;
  }
`;

export const OutlineButton = styled.button`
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
    width: 100%;
    height: 40px;
  }
`;

export const PrimaryButton = styled.button`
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
