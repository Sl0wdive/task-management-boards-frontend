export interface IBoard {
  _id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface ICard {
  _id: string;
  board_id: string;
  title: string;
  description: string;
  status: "To do" | "In progress" | "Done";
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface BoardState {
  currentBoard: IBoard | null;
  cards: ICard[];
  loading: boolean;
  error: string | null;
}

export interface AppState {
  board: BoardState;
}

export type ColumnType = "To do" | "In progress" | "Done";

export interface DragItem {
  type: "card";
  card: ICard;
}