import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  *:before,
  *:after {
    box-sizing: border-box;
  }

  html {
    color-scheme: ${(props) => (props.theme.mode === "dark" ? "dark" : "light")};
  }

  html,
  body {
    width: 100%;
    min-height: 100%;
    font-family: ${(props) => props.theme.typography.fontFamily};
    color: ${(props) => props.theme.colors.black};
    background-color: ${(props) => props.theme.colors.mainBackground};
    -webkit-font-smoothing: antialiased;
    transition:
      background-color 250ms ease,
      color 250ms ease;
  }

  a,
  a:visited {
    text-decoration: none;
    cursor: pointer;
  }

  button {
    cursor: pointer;
    outline: none;
    font-family: inherit;
  }

  input,
  textarea,
  select {
    font-family: inherit;
    color: inherit;
  }

  ul li {
    list-style: none;
  }

  :focus-visible {
    outline: 2px solid ${(props) => props.theme.colors.primary};
    outline-offset: 2px;
  }

  * {
    scrollbar-width: thin;
    scrollbar-color: ${(props) => props.theme.colors.lightGray} transparent;
  }

  *::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  *::-webkit-scrollbar-thumb {
    background-color: ${(props) => props.theme.colors.lightGray};
    border-radius: 8px;
  }

  @keyframes card-animation {
    0% {
      height: 0;
      opacity: 0;
    }
    100% {
      height: auto;
      opacity: 1;
    }
  }
`;
