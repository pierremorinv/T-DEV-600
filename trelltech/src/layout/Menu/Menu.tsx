import { Link } from "react-router-dom";
import useTable from "../../Services/FetchTables";
import { useState } from "react";
import { BoardModel } from "../../models/BoardModel";
import useCreateBoard from "../../Services/CreateBoard";
import useDeleteBoard from "../../Services/DeleteBoard";
import "./Menu.css";

export default function Menu() {
  const { data: tables, refetch: refetchTables } = useTable();
  const [boardName, setBoardName] = useState("");
  const createBoardMutation = useCreateBoard();
  const deleteBoardMutation = useDeleteBoard();

  console.log("Board name:", boardName);

  const handleCreateBoard = () => {
    if (boardName) {
      console.log("Creating board...");
      createBoardMutation.mutate(boardName, {
        onSuccess: () => {
          setBoardName("");
          refetchTables();
        },
      });
    }
  };

  console.log("Tables:", tables);
  tables &&
    tables.forEach((table: BoardModel) =>
      console.log("Rendering link with shortLink:", table.shortLink)
    );

  return (
    <div className="bg-gray-800">
      <header>
        <h1>TrellTeck </h1>
      </header>

      <div className="flex items-center px-4 py-3">
        <div className="menu-list-boards">
          <h2>Vos boards</h2>
          {tables &&
            tables.map(
              (table: BoardModel, index: number) => (
                console.log("L'id de la board est :" + table.shortLink),
                (
                  <div key={index}>
                    <Link
                      to={`/board/${table.shortLink}`}
                      aria-current={table.current ? "page" : undefined}
                    >
                      {table.name}
                    </Link>
                    <button
                      onClick={() => {
                        console.log("Deleting board...");
                        deleteBoardMutation.mutate(table.shortLink, {
                          onSuccess: () => {
                            refetchTables();
                          },
                        });
                      }}
                    >
                      X
                    </button>
                  </div>
                )
              )
            )}
        </div>
        <div className="menu-create-board">
          {" "}
          <h2>Créer votre board</h2>
          <input
            type="text"
            placeholder="le nom de votre board"
            value={boardName}
            onChange={(e) => setBoardName(e.target.value)}
          ></input>
          <button onClick={handleCreateBoard}>✖️</button>
        </div>
      </div>
    </div>
  );
}
