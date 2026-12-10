import Card from "../Card/Card";
import {
  ColumnContainer,
  ColumnTitle,
  ColumnCount,
  CardsContainer,
} from "./Column.styled";

const Column = ({ title, cards = [], count = cards.length }) => {
  return (
    <ColumnContainer>
      <ColumnTitle>
        <p>{title}</p>
        <ColumnCount $isEmpty={count === 0}>{count}</ColumnCount>
      </ColumnTitle>
      <CardsContainer>
        {cards.map((card) => (
          <Card
            key={card.id}
            id={card.id}
            theme={card.theme}
            text={card.text}
            title={card.title}
            date={card.date}
          />
        ))}
      </CardsContainer>
    </ColumnContainer>
  );
};

export default Column;
