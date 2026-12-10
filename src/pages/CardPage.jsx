import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import styled from "styled-components";
import { Wrapper } from "../components/App.styled";
import Header from "../components/Header/Header";
import PopBrowse from "../components/PopBrowse/PopBrowse";
import Main from "../components/Main/Main";
import Loader from "../components/Loader/Loader";
import { tasksAPI } from "../services/api";
import { notifyError } from "../utils/toast";
import { getTopicTheme } from "../utils/task";

const CardPageContainer = styled.div`
  width: 100%;
  min-height: 100vh;
  background-color: ${(props) => props.theme.colors.mainBackground};
  position: relative;
`;

const ErrorContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 20px;
  min-height: 320px;
  padding: 40px 20px;
  text-align: center;
`;

const ErrorText = styled.p`
  color: ${(props) => props.theme.colors.danger};
  font-size: 16px;
`;

const ButtonRow = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: center;
`;

const RetryButton = styled.button`
  padding: 10px 20px;
  background-color: ${(props) => props.theme.colors.primary};
  color: ${(props) => props.theme.colors.white};
  border: none;
  border-radius: ${(props) => props.theme.borderRadius.small};
  font-size: 14px;
  transition: background-color 200ms ease;

  &:hover:not(:disabled) {
    background-color: ${(props) => props.theme.colors.primaryHover};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const BackLink = styled(Link)`
  padding: 10px 20px;
  color: ${(props) => props.theme.colors.primary};
  border: 1px solid ${(props) => props.theme.colors.primary};
  border-radius: ${(props) => props.theme.borderRadius.small};
  font-size: 14px;

  &:hover {
    background-color: ${(props) => props.theme.colors.primaryLight};
  }
`;

const CardPage = () => {
  const { id } = useParams();
  const [card, setCard] = useState(null);
  const [isLoading, setIsLoading] = useState(Boolean(id));
  const [isRetrying, setIsRetrying] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return undefined;

    let isCancelled = false;

    const applyTask = (task) => {
      setCard({ ...task, id: task._id, theme: getTopicTheme(task.topic) });
      setError("");
    };

    tasksAPI
      .getById(id)
      .then((task) => {
        if (isCancelled) return;

        if (!task) {
          throw new Error("Задача не найдена");
        }

        applyTask(task);
      })
      .catch((err) => {
        if (isCancelled) return;

        const message = err.message || "Не удалось загрузить задачу";

        setError(message);
        notifyError(message);
      })
      .finally(() => {
        if (isCancelled) return;

        setIsLoading(false);
        setIsRetrying(false);
      });

    return () => {
      isCancelled = true;
    };
  }, [id]);

  const handleRetry = async () => {
    setIsRetrying(true);

    try {
      const task = await tasksAPI.getById(id);

      if (!task) {
        throw new Error("Задача не найдена");
      }

      setCard({ ...task, id: task._id, theme: getTopicTheme(task.topic) });
      setError("");
    } catch (err) {
      const message = err.message || "Не удалось загрузить задачу";

      setError(message);
      notifyError(message);
    } finally {
      setIsLoading(false);
      setIsRetrying(false);
    }
  };

  const handleCardUpdate = (updatedCardData) => {
    setCard((prevCard) => ({
      ...prevCard,
      ...updatedCardData,
      theme: getTopicTheme(updatedCardData.topic || prevCard.topic),
    }));
  };

  const isPending = isLoading || isRetrying;

  return (
    <Wrapper>
      <Header />
      <CardPageContainer>
        <Main hideDataFetch />
        {isPending && <Loader text="Загружаем задачу..." size="large" />}
        {!isPending && error && (
          <ErrorContainer>
            <ErrorText>{error}</ErrorText>
            <ButtonRow>
              <RetryButton
                type="button"
                onClick={handleRetry}
                disabled={isRetrying}
              >
                {isRetrying ? "Повторяем..." : "Повторить попытку"}
              </RetryButton>
              <BackLink to="/">Вернуться на доску</BackLink>
            </ButtonRow>
          </ErrorContainer>
        )}
        {!isPending && !error && card && (
          <PopBrowse
            key={card._id}
            card={card}
            onCardUpdate={handleCardUpdate}
          />
        )}
      </CardPageContainer>
    </Wrapper>
  );
};

export default CardPage;
