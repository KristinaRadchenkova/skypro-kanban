import {
  DotsLoader,
  LoaderText,
  LoaderWrapper,
  RingSpinner,
} from "./Loader.styled";

export const Spinner = ({ size = "medium" }) => (
  <RingSpinner
    $size={size}
    viewBox="0 0 50 50"
    role="progressbar"
    aria-label="Загрузка"
  >
    <circle className="track" cx="25" cy="25" r="20" />
    <circle className="indicator" cx="25" cy="25" r="20" />
  </RingSpinner>
);

export const ButtonLoader = ({ withText = false, color = "white" }) => (
  <DotsLoader $withText={withText} $color={color} aria-hidden="true">
    <span />
    <span />
    <span />
  </DotsLoader>
);

const Loader = ({ text = "Загрузка...", size = "medium", inline = false }) => (
  <LoaderWrapper $inline={inline}>
    <Spinner size={size} />
    {text && <LoaderText>{text}</LoaderText>}
  </LoaderWrapper>
);

export default Loader;
