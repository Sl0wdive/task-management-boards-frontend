import React from "react";
import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import type { ColumnType, ICard } from "../../types";
import Card from "../Card";
import "./Column.css";
import AddCardButton from "../AddCardButton";

interface ColumnProps {
  id: ColumnType;
  title: string;
  cards: ICard[];
}

const Column: React.FC<ColumnProps> = ({ id, title, cards }) => {
  const { setNodeRef } = useDroppable({
    id,
    data: {
      type: "column",
    },
  });

  const cardIds = cards.map(card => card._id);

  return (
    <div className="column">
      <div className="column-header">
        <h3>{title}</h3>
        <span className="card-count">{cards.length}</span>
      </div>
      
      <div ref={setNodeRef} className="column-content">
        <SortableContext items={cardIds} strategy={verticalListSortingStrategy}>
          {cards.map(card => (
            <Card key={card._id} card={card} />
          ))}
        </SortableContext>

        <AddCardButton columnId={id} />
        
        {cards.length === 0 && (
          <div className="empty-column">
            Drop cards here or add a new card
          </div>
        )}
      </div>
    </div>
  );
};

export default Column;