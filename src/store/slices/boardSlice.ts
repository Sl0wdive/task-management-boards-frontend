import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../../axios";
import type { ICard, BoardState, ColumnType } from "../../types";

export const fetchBoard = createAsyncThunk("board/fetchBoard", async (boardId: string) => {
  const { data: board } = await axios.get(`/boards/${boardId}`);
  const { data: cards } = await axios.get(`/cards/board/${boardId}`);
  return { board, cards };
});

export const createNewBoard = createAsyncThunk("board/createBoard", async (name: string) => {
  const { data } = await axios.post("/boards", { name });
  console.log("Create board response:", data);
  
  const board = data.board || data;
  
  if (!board || !board._id) {
    throw new Error("Board creation failed - no board ID returned");
  }
  
  const { data: cards } = await axios.get(`/cards/board/${board._id}`);
  return { board, cards };
});

export const updateBoard = createAsyncThunk("board/updateBoard", async ({ boardId, name }: { boardId: string; name: string }) => {
  const { data } = await axios.put(`/boards/${boardId}`, { name });
  return data.board;
});

export const deleteBoard = createAsyncThunk("board/deleteBoard", async (boardId: string) => {
  await axios.delete(`/boards/${boardId}`);
  return boardId;
});

export const createCard = createAsyncThunk("board/createCard", async (cardData: Omit<ICard, "_id" | "createdAt" | "updatedAt">) => {
  const { data } = await axios.post("/cards", cardData);
  return data.card;
});

export const updateCard = createAsyncThunk("board/updateCard", async (cardData: ICard) => {
  const { data } = await axios.put(`/cards/${cardData._id}`, cardData);
  return data.card;
});

export const deleteCard = createAsyncThunk("board/deleteCard", async (cardId: string) => {
  await axios.delete(`/cards/${cardId}`);
  return cardId;
});

export const moveCard = createAsyncThunk("board/moveCard", async ({
  cardId,
  newStatus,
  newOrder,
}: {
  cardId: string;
  newStatus: ColumnType;
  newOrder: number;
  boardId: string;
}) => {
  const { data } = await axios.patch(`/cards/${cardId}/order`, { 
    order: newOrder, 
    status: newStatus 
  });
  return { card: data.card, newStatus, newOrder };
});

export const reorderCards = createAsyncThunk("board/reorderCards", async ({ 
  boardId, 
  cardOrders 
}: { 
  boardId: string; 
  cardOrders: Array<{ card_id: string; order: number }> 
}) => {
  await axios.patch(`/cards/board/${boardId}/reorder`, { cardOrders });
  return cardOrders;
});

const initialState: BoardState = {
  currentBoard: null,
  cards: [],
  loading: false,
  error: null,
};

const boardSlice = createSlice({
  name: "board",
  initialState,
  reducers: {
    clearBoard: (state) => {
      state.currentBoard = null;
      state.cards = [];
      state.error = null;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBoard.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBoard.fulfilled, (state, action) => {
        state.loading = false;
        state.currentBoard = action.payload.board;
        state.cards = action.payload.cards;
      })
      .addCase(fetchBoard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch board";
      })
      .addCase(createNewBoard.fulfilled, (state, action) => {
        state.currentBoard = action.payload.board;
        state.cards = action.payload.cards;
      })
      .addCase(updateBoard.fulfilled, (state, action) => {
        state.currentBoard = action.payload;
      })
      .addCase(deleteBoard.fulfilled, (state) => {
        state.currentBoard = null;
        state.cards = [];
      })
      .addCase(createCard.fulfilled, (state, action) => {
        state.cards.push(action.payload);
      })
      .addCase(updateCard.fulfilled, (state, action) => {
        const index = state.cards.findIndex(card => card._id === action.payload._id);
        if (index !== -1) {
          state.cards[index] = action.payload;
        }
      })
      .addCase(moveCard.fulfilled, (state, action) => {
        const { card } = action.payload;
        const index = state.cards.findIndex(c => c._id === card._id);
        if (index !== -1) {
          state.cards[index] = card;
        }
      })
      .addCase(deleteCard.fulfilled, (state, action) => {
        state.cards = state.cards.filter(card => card._id !== action.payload);
      })
      .addCase(reorderCards.fulfilled, (state, action) => {
        action.payload.forEach(({ card_id, order }) => {
          const card = state.cards.find(c => c._id === card_id);
          if (card) {
            card.order = order;
          }
        });
        state.cards.sort((a, b) => a.order - b.order);
      });
  },
});

export const { clearBoard, setError } = boardSlice.actions;
export default boardSlice.reducer;