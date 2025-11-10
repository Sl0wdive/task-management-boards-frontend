import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store";
import { createCard, updateCard } from "../../store/slices/boardSlice";
import type { ICard, ColumnType } from "../../types";
import "./CardForm.css";

interface CardFormProps {
  card?: ICard;
  columnId?: ColumnType;
  onSave: () => void;
  onCancel: () => void;
}

const CardForm: React.FC<CardFormProps> = ({
  card,
  columnId,
  onSave,
  onCancel,
}) => {
  const [title, setTitle] = useState(card?.title || "");
  const [description, setDescription] = useState(card?.description || "");
  const [status, setStatus] = useState<ColumnType>(
    card?.status || columnId || "To do"
  );
  const [error, setError] = useState<string | null>(null);

  const dispatch = useDispatch<AppDispatch>();
  const { currentBoard } = useSelector((state: RootState) => state.board);

  useEffect(() => {
    if (card) {
      setTitle(card.title);
      setDescription(card.description);
      setStatus(card.status);
    }
  }, [card]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!title.trim()) {
      setError("Title is required");
      return;
    }

    if (!currentBoard) {
      setError("No board selected");
      return;
    }

    try {
      if (card) {
        await dispatch(
          updateCard({
            ...card,
            title: title.trim(),
            description: description.trim(),
            status,
          })
        ).unwrap();
      } else {
        const cardData = {
          board_id: currentBoard._id,
          title: title.trim(),
          description: description.trim(),
          status: columnId || status,
          order: 0,
        };

        await dispatch(createCard(cardData)).unwrap();
      }

      onSave();
    } catch (error: unknown) {
      console.error("Failed to save card:", error);

      if (error && typeof error === "object" && "response" in error) {
        const axiosError = error as {
          response?: { data?: { message?: string } };
        };
        setError(axiosError.response?.data?.message || "Failed to save card");
      } else if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Failed to save card");
      }
    }
  };

  return (
    <form className="card-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Card title..."
        className="card-input"
        autoFocus
      />
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Card description..."
        className="card-textarea"
        rows={3}
      />

      {!card && !columnId && (
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as ColumnType)}
          className="status-select"
        >
          <option value="To do">To Do</option>
          <option value="In progress">In Progress</option>
          <option value="Done">Done</option>
        </select>
        
      )}

      {error && <div className="error-message">{error}</div>}

      <div className="form-actions">
        <button type="submit" className="save-btn">
          {card ? "Update" : "Create"} Card
        </button>
        <button type="button" onClick={onCancel} className="cancel-btn">
          Cancel
        </button>
      </div>
    </form>
  );
};

export default CardForm;
