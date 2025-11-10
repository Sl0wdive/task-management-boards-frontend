import React from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  DragOverlay,
  defaultDropAnimationSideEffects,
  type DragStartEvent,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store";
import { moveCard } from "../../store/slices/boardSlice";
import type { ColumnType, ICard } from "../../types";
import Card from "../Card";

interface DndProviderProps {
  children: React.ReactNode;
}

export const DndProvider: React.FC<DndProviderProps> = ({ children }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { currentBoard, cards } = useSelector(
    (state: RootState) => state.board
  );
  const [activeCard, setActiveCard] = React.useState<ICard | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const getCardsByStatus = (status: ColumnType): ICard[] => {
    return cards
      .filter((card) => card.status === status)
      .sort((a, b) => a.order - b.order);
  };

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const activeCard = cards.find((card) => card._id === active.id);
    setActiveCard(activeCard || null);
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveCard(null);

    if (!over || !currentBoard) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    const activeCard = cards.find((card) => card._id === activeId);
    if (!activeCard) return;

    const isOverColumn = over.data.current?.type === "column";
    const isOverCard = over.data.current?.type === "card";

    let targetStatus: ColumnType = activeCard.status;
    let targetOrder = 0;

    if (isOverColumn) {
      targetStatus = overId as ColumnType;
      const columnCards = cards.filter((card) => card.status === targetStatus);
      targetOrder = columnCards.length;
    } else if (isOverCard) {
      const overCard = cards.find((card) => card._id === overId);
      if (!overCard) return;

      targetStatus = overCard.status;
      const columnCards = getCardsByStatus(targetStatus);
      const overIndex = columnCards.findIndex((card) => card._id === overId);

      targetOrder = overIndex + 1;
    }

    dispatch(
      moveCard({
        cardId: activeId,
        newStatus: targetStatus,
        newOrder: targetOrder,
        boardId: currentBoard._id,
      })
    );
  };

  const dropAnimation = {
    sideEffects: defaultDropAnimationSideEffects({
      styles: {
        active: {
          opacity: "0.5",
        },
      },
    }),
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      modifiers={[]}
    >
      {children}
      <DragOverlay dropAnimation={dropAnimation}>
        {activeCard ? <Card card={activeCard} /> : null}
      </DragOverlay>
    </DndContext>
  );
};
