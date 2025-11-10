import React from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../../store";
import { DndProvider } from "../DndProvider";
import Column from "../Column";
import type { ColumnType } from "../../types";
import "./Board.css";

const Board: React.FC = () => {
  const { currentBoard, cards } = useSelector((state: RootState) => state.board);

  const columns: { id: ColumnType; title: string }[] = [
    { id: "To do", title: "To Do" },
    { id: "In progress", title: "In Progress" },
    { id: "Done", title: "Done" },
  ];

  const getCardsByStatus = (status: ColumnType) => {
    return cards
      .filter(card => card.status === status)
      .sort((a, b) => a.order - b.order);
  };

  if (!currentBoard) return null;

  return (
    <div className="board">
      <DndProvider>
        <div className="columns-container">
          {columns.map(column => (
            <Column
              key={column.id}
              id={column.id}
              title={column.title}
              cards={getCardsByStatus(column.id)}
            />
          ))}
        </div>
      </DndProvider>
    </div>
  );
};

export default Board;