const sharedColors = {
  primary: "#565EEF",
  primaryHover: "#33399B",
  primaryLight: "#EDEEFD",
  white: "#FFFFFF",
  orange: "#FF6D00",
  orangeLight: "#FFE4C2",
  green: "#06B16E",
  greenLight: "#B4FDD1",
  purple: "#9A48F1",
  purpleLight: "#E9D4FF",
  danger: "#C33C3C",
  dangerHover: "#A32F2F",
  dangerLight: "#FFEEEE",
  success: "#2D7A2D",
  successLight: "#E6F7E6",
};

export const theme = {
  mode: "light",
  colors: {
    ...sharedColors,
    black: "#000000",
    background: "#F1F1F1",
    mainBackground: "#EAEEF6",
    surface: "#FFFFFF",
    inputBackground: "#EAEEF6",
    gray: "#94A6BE",
    lightGray: "#D4DBE5",
    border: "rgba(148, 166, 190, 0.4)",
    overlay: "rgba(0, 0, 0, 0.5)",
    shadow: "0px 10px 39px 0px rgba(26, 56, 101, 0.21)",
    transparent: "transparent",
  },

  spacing: {
    xs: "4px",
    sm: "8px",
    md: "16px",
    lg: "24px",
    xl: "32px",
  },

  typography: {
    fontFamily: "'Roboto', Arial, Helvetica, sans-serif",
    fontSize: {
      small: "10px",
      medium: "14px",
      large: "20px",
    },
    fontWeight: {
      normal: 400,
      medium: 500,
      semiBold: 600,
      bold: 700,
    },
  },

  breakpoints: {
    mobile: "495px",
    tablet: "660px",
    desktop: "1200px",
  },

  borderRadius: {
    small: "4px",
    medium: "8px",
    large: "10px",
    circle: "50%",
  },

  animation: {
    card: "card-animation 500ms linear",
  },
};

export const darkTheme = {
  ...theme,
  mode: "dark",
  colors: {
    ...theme.colors,
    black: "#E7EAF0",
    background: "#191B1F",
    mainBackground: "#22252B",
    surface: "#2C3038",
    inputBackground: "#363B45",
    gray: "#9AA7B8",
    lightGray: "#4A505C",
    border: "rgba(148, 166, 190, 0.25)",
    overlay: "rgba(0, 0, 0, 0.65)",
    shadow: "0px 10px 39px 0px rgba(0, 0, 0, 0.55)",
    primaryLight: "#33384D",
    dangerLight: "#43262A",
    successLight: "#21361F",
  },
};
