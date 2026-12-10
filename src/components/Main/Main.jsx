import { useEffect, useMemo, useRef, useState } from "react";
import Column from "../Column/Column";
import Loader from "../Loader/Loader";
import {
  MainContainer,
  MainBlock,
  MainContent,
  ErrorContainer,
  ErrorText,
  RetryButton,
  EmptyState,
  EmptyStateIcon,
  EmptyStateTitle,
  EmptyStateText,
  EmptyStateButton,
  BoardToolbar,
  SearchIcon,
  SearchInput,
  SearchClearButton,
  BoardHint,
  SkeletonGrid,
  SkeletonColumn,
  SkeletonTitle,
  SkeletonCard,
  SkeletonLine,
} from "./Main.styled";
import { Container } from "../App.styled";
import { useTasks } from "../../contexts/TaskContext";
import { tasksAPI } from "../../services/api";
import { notifyError, notifySuccess } from "../../utils/toast";
import { STATUSES, formatDate, getTopicTheme } from "../../utils/task";

const SKELETON_COLUMNS = [0, 1, 2, 3, 4];

const Main = ({ hideDataFetch = false }) => {
  const { tasks, isLoading, error, setTasks, fetchTasks } = useTasks();
  const [query, setQuery] = useState("");
  const [isRetrying, setIsRetrying] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    const loadTasks = async () => {
      const cachedTasks = tasksAPI.getTasksFromCache();

      if (cachedTasks && cachedTasks.length > 0) {
        setTasks(cachedTasks);
        return;
      }

      try {
        await fetchTasks();
      } catch (err) {
        notifyError(err.message);
      }
    };

    loadTasks();
  }, [fetchTasks, setTasks]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      const target = event.target;
      const isTyping =
        target instanceof HTMLElement &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if (event.key === "/" && !isTyping) {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleRetry = async () => {
    setIsRetrying(true);

    try {
      await fetchTasks(true);
      notifySuccess("Список задач обновлён");
    } catch (err) {
      notifyError(err.message);
    } finally {
      setIsRetrying(false);
    }
  };

  const filteredTasks = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) return tasks;

    return tasks.filter((task) =>
      [task.title, task.description, task.topic].some((field) =>
        String(field ?? "")
          .toLowerCase()
          .includes(normalizedQuery),
      ),
    );
  }, [tasks, query]);

  const hasTasks = tasks.length > 0;
  const hasFoundTasks = filteredTasks.length > 0;

  if (isLoading && !hasTasks && !hideDataFetch) {
    return (
      <MainContainer>
        <Container>
          <MainBlock>
            <Loader text="Загружаем задачи..." size="large" inline />
            <SkeletonGrid>
              {SKELETON_COLUMNS.map((column) => (
                <SkeletonColumn key={column}>
                  <SkeletonTitle />
                  <SkeletonCard>
                    <SkeletonLine $width="45%" />
                    <SkeletonLine $width="80%" />
                    <SkeletonLine $width="35%" />
                  </SkeletonCard>
                  <SkeletonCard>
                    <SkeletonLine $width="50%" />
                    <SkeletonLine $width="70%" />
                  </SkeletonCard>
                </SkeletonColumn>
              ))}
            </SkeletonGrid>
          </MainBlock>
        </Container>
      </MainContainer>
    );
  }

  if (error && !hasTasks && !hideDataFetch) {
    return (
      <MainContainer>
        <Container>
          <ErrorContainer>
            <ErrorText>{error}</ErrorText>
            <RetryButton
              type="button"
              onClick={handleRetry}
              disabled={isRetrying}
            >
              {isRetrying ? "Повторяем..." : "Повторить попытку"}
            </RetryButton>
          </ErrorContainer>
        </Container>
      </MainContainer>
    );
  }

  if (!hasTasks) {
    return (
      <MainContainer>
        <Container>
          <MainBlock>
            <EmptyState>
              <EmptyStateIcon>📋</EmptyStateIcon>
              <EmptyStateTitle>Новых задач нет</EmptyStateTitle>
              <EmptyStateText>
                Создайте свою первую задачу, нажав кнопку «Создать новую задачу»
              </EmptyStateText>
            </EmptyState>
          </MainBlock>
        </Container>
      </MainContainer>
    );
  }

  return (
    <MainContainer>
      <Container>
        <MainBlock>
          <BoardToolbar>
            <SearchIcon aria-hidden="true">🔍</SearchIcon>
            <SearchInput
              ref={searchRef}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Найти задачу по названию, описанию или категории"
              aria-label="Поиск задач"
            />
            {query && (
              <SearchClearButton
                type="button"
                onClick={() => setQuery("")}
                aria-label="Очистить поиск"
              >
                ✕
              </SearchClearButton>
            )}
          </BoardToolbar>

          <BoardHint>
            {query
              ? `Найдено ${filteredTasks.length} из ${tasks.length}`
              : `Всего задач: ${tasks.length}. Быстрый поиск — клавиша «/»`}
          </BoardHint>

          {!hasFoundTasks ? (
            <EmptyState>
              <EmptyStateIcon>🔍</EmptyStateIcon>
              <EmptyStateTitle>Ничего не найдено</EmptyStateTitle>
              <EmptyStateText>
                По запросу «{query}» задач нет. Попробуйте изменить запрос.
              </EmptyStateText>
              <EmptyStateButton type="button" onClick={() => setQuery("")}>
                Сбросить поиск
              </EmptyStateButton>
            </EmptyState>
          ) : (
            <MainContent>
              {STATUSES.map((status) => {
                const columnTasks = filteredTasks.filter(
                  (task) => task.status === status,
                );

                return (
                  <Column
                    key={status}
                    title={status}
                    count={columnTasks.length}
                    cards={columnTasks.map((task) => ({
                      id: task._id,
                      theme: getTopicTheme(task.topic),
                      text: task.topic,
                      title: task.title,
                      date: formatDate(task.date),
                    }))}
                  />
                );
              })}
            </MainContent>
          )}

          {isRetrying && <Loader text="Обновляем список задач..." />}
        </MainBlock>
      </Container>
    </MainContainer>
  );
};

export default Main;
