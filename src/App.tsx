import React from "react";
import { Provider } from "react-redux";
import { store } from "./store";
import BoardManager from "./components/BoardManager";
import "./App.css";

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <div className="app">
        <header className="app-header">
          <h1>Task Management Boards</h1>
        </header>
        <main className="app-main">
          <BoardManager />
        </main>
      </div>
    </Provider>
  );
};

export default App;
