import React, { useState } from "react";
import type { ColumnType } from "../../types";
import CardForm from "../CardForm";
import "./AddCardButton.css";

interface AddCardButtonProps {
  columnId: ColumnType;
}

const AddCardButton: React.FC<AddCardButtonProps> = ({ columnId }) => {
  const [isAdding, setIsAdding] = useState(false);

  const handleAddClick = () => {
    setIsAdding(true);
  };

  const handleSave = () => {
    setIsAdding(false);
  };

  const handleCancel = () => {
    setIsAdding(false);
  };

  if (isAdding) {
    return (
      <CardForm
        columnId={columnId}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    );
  }

  return (
    <button onClick={handleAddClick} className="add-card-btn">
      + Add Card
    </button>
  );
};

export default AddCardButton;