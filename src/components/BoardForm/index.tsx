import React, { useState } from "react";
import "./BoardForm.css";

interface BoardFormProps {
  onSubmit: (name: string) => void;
  onCancel: () => void;
  initialName?: string;
  isEditing?: boolean;
}

const BoardForm: React.FC<BoardFormProps> = ({ 
  onSubmit, 
  onCancel, 
  initialName = "",
  isEditing = false 
}) => {
  const [name, setName] = useState(initialName);
  const [errors, setErrors] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const trimmedName = name.trim();
    
    if (!trimmedName) {
      setErrors("Board name is required");
      return;
    }
    
    if (trimmedName.length > 100) {
      setErrors("Board name must be less than 100 characters");
      return;
    }
    
    setErrors(null);
    onSubmit(trimmedName);
    setName("");
  };

  const handleCancel = () => {
    setName("");
    setErrors(null);
    onCancel();
  };

  return (
    <div className="board-form-overlay">
      <div className="board-form-container">
        <form onSubmit={handleSubmit} className="board-form">
          <h3>{isEditing ? "Edit Board" : "Create New Board"}</h3>
          
          <div className="form-group">
            <label htmlFor="board-name" className="form-label">
              Board Name
            </label>
            <input
              id="board-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setErrors(null);
              }}
              placeholder="Enter board name..."
              className={`form-input ${errors ? "error" : ""}`}
              autoFocus
              maxLength={100}
            />
            <div className="character-count">
              {name.length}/100
            </div>
            {errors && <div className="error-message">{errors}</div>}
          </div>

          <div className="form-actions">
            <button 
              type="submit" 
              className="submit-btn"
              disabled={!name.trim()}
            >
              {isEditing ? "Update Board" : "Create Board"}
            </button>
            <button 
              type="button" 
              onClick={handleCancel}
              className="cancel-btn"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BoardForm;