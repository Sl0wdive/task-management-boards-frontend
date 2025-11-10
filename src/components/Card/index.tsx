import React, { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../store";
import { deleteCard } from "../../store/slices/boardSlice";
import type { ICard } from "../../types";
import CardForm from "../CardForm";
import "./Card.css";

interface CardProps {
  card: ICard;
}

const Card: React.FC<CardProps> = ({ card }) => {
  const [isEditing, setIsEditing] = useState(false);
  const dispatch = useDispatch<AppDispatch>();

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: card._id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsEditing(true);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this card?")) {
      dispatch(deleteCard(card._id));
    }
  };

  const handleSave = () => {
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  if (isEditing) {
    return <CardForm card={card} onSave={handleSave} onCancel={handleCancel} />;
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`card ${isDragging ? "dragging" : ""} card-${card.status
        .toLowerCase()
        .replace(" ", "-")}`}
    >
      <div className="card-content">
        <h4 className="card-title">{card.title}</h4>
        <p className="card-description">{card.description}</p>
      </div>
      <div className="card-actions">
        <button onClick={handleEdit} className="edit-btn">
          Edit
        </button>
        <button
          onClick={handleDelete}
          className="delete-btn"
          onMouseDown={(e) => e.stopPropagation()}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default Card;
