import styled from "styled-components";

export const PopUserSet = styled.div`
  display: ${(props) => (props.$isOpen ? "block" : "none")};
  position: absolute;
  top: 61px;
  right: 0;
  width: 260px;
  border-radius: ${(props) => props.theme.borderRadius.large};
  border: 0.7px solid ${(props) => props.theme.colors.border};
  background: ${(props) => props.theme.colors.surface};
  box-shadow: 0px 10px 39px 0px ${(props) => props.theme.colors.shadow};
  padding: 34px;
  text-align: center;
  z-index: 2;
`;

export const PopUserName = styled.p`
  color: ${(props) => props.theme.colors.black};
  font-size: 14px;
  font-weight: ${(props) => props.theme.typography.fontWeight.medium};
  line-height: 21px;
  letter-spacing: -0.14px;
  margin-bottom: 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const PopUserMail = styled.p`
  color: ${(props) => props.theme.colors.gray};
  font-size: 14px;
  line-height: 21px;
  letter-spacing: -0.14px;
  margin-bottom: 10px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const PopUserTheme = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 30px;
  gap: 10px;
`;

export const ThemeToggleLabel = styled.label`
  color: ${(props) => props.theme.colors.black};
  font-size: 14px;
  line-height: 21px;
  letter-spacing: -0.14px;
  cursor: pointer;
  user-select: none;
`;

export const ThemeSwitch = styled.input.attrs({ type: "checkbox" })`
  position: relative;
  flex-shrink: 0;
  width: 28px;
  height: 16px;
  border-radius: 100px;
  background: ${(props) => props.theme.colors.lightGray};
  outline: none;
  appearance: none;
  cursor: pointer;
  transition: background-color 250ms ease;

  &::before {
    content: "";
    position: absolute;
    top: 2px;
    left: 2px;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background-color: ${(props) => props.theme.colors.white};
    transition: left 250ms ease;
  }

  &:checked {
    background: ${(props) => props.theme.colors.primary};
  }

  &:checked::before {
    left: 14px;
  }
`;

export const PopUserButton = styled.button`
  width: 72px;
  height: 30px;
  background: transparent;
  color: ${(props) => props.theme.colors.primary};
  border-radius: ${(props) => props.theme.borderRadius.small};
  border: 1px solid ${(props) => props.theme.colors.primary};
  cursor: pointer;

  &:hover {
    background-color: ${(props) => props.theme.colors.primaryHover};
    color: ${(props) => props.theme.colors.white};
  }
`;
