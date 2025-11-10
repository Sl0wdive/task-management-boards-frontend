import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store";
import { fetchBoard, createNewBoard, deleteBoard, clearBoard } from "../../store/slices/boardSlice";
import Board from "../Board";
import BoardForm from "../BoardForm";
import "./BoardManager.css";

const BoardManager: React.FC = () => {
  const [boardIdInput, setBoardIdInput] = useState("");
  const [showCreateForm, setShowCreateForm] = useState(false);
  
  const dispatch = useDispatch<AppDispatch>();
  const { currentBoard, loading, error } = useSelector((state: RootState) => state.board);

  const handleLoadBoard = () => {
    if (boardIdInput.trim()) {
      dispatch(fetchBoard(boardIdInput.trim()));
    }
  };

  const handleCreateBoard = async (name: string) => {
    try {
      await dispatch(createNewBoard(name)).unwrap();
      setShowCreateForm(false);
    } catch (error) {
      console.error("Failed to create board:", error);
    }
  };

  const handleDeleteBoard = () => {
    if (currentBoard && window.confirm(`Are you sure you want to delete the board "${currentBoard.name}"? This will also delete all cards in this board.`)) {
      dispatch(deleteBoard(currentBoard._id));
    }
  };

  const handleClearBoard = () => {
    dispatch(clearBoard());
    setBoardIdInput("");
  };

  return (
    <div className="board-manager">
      {!currentBoard ? (
        <div className="board-setup">
          <div className="load-board">
            <h2>Load Existing Board</h2>
            <div className="input-group">
              <input
                type="text"
                value={boardIdInput}
                onChange={(e) => setBoardIdInput(e.target.value)}
                placeholder="Enter board ID..."
                className="board-input"
              />
              <button onClick={handleLoadBoard} disabled={loading}>
                {loading ? "Loading..." : "Load Board"}
              </button>
            </div>
            
            <div className="divider">OR</div>
            
            <button 
              onClick={() => setShowCreateForm(true)}
              className="create-board-btn"
            >
              Create New Board
            </button>
          </div>

          {showCreateForm && (
            <BoardForm
              onSubmit={handleCreateBoard}
              onCancel={() => setShowCreateForm(false)}
            />
          )}

          {error && <div className="error-message">{error}</div>}
        </div>
      ) : (
        <div className="board-view">
          <div className="board-header">
            <h2>{currentBoard.name}</h2>
            <div className="board-actions">
              <span className="board-id">ID: {currentBoard._id}</span>
              <button onClick={handleDeleteBoard} className="delete-board-btn">
                Delete Board
              </button>
              <button onClick={handleClearBoard} className="clear-btn">
                Load Different Board
              </button>
            </div>
          </div>
          <Board />
        </div>
      )}
    </div>
  );
};

export default BoardManager;