import { Link, useParams } from "react-router-dom";
import { useState } from "react";
import { BoardModel } from "../../models/BoardModel";
import useCreateBoard from "../../Services/Boards/CreateBoard";
import useDeleteBoard from "../../Services/Boards/DeleteBoard";
import useBoardFromWorkSpace from "../../Services/WorkSpaces/fetchBoardFromWorkSpace";
import useWorkSpaces from "../../Services/WorkSpaces/FetchWorkSpaces";
import { WorkSpaceModel } from "../../models/WorkSpaceModel";

export default function WorkSpace() {
  const { id } = useParams<{ id: string }>();
  const { data: boards, refetch: refetchBoards } = useBoardFromWorkSpace(
    id || "default-id"
  );
  const { data: workspaces } = useWorkSpaces();
  const [boardName, setBoardName] = useState("");
  const createBoardMutation = useCreateBoard();
  const deleteBoardMutation = useDeleteBoard();

  const handleCreateBoard = () => {
    if (boardName) {
      createBoardMutation.mutate(boardName, {
        onSuccess: () => {
          setBoardName("");
          refetchBoards();
        },
      });
    }
  };

  return (
    <div>
      <h1>WorkSpace</h1>
      <div>
        {workspaces &&
          workspaces.map((workspace: WorkSpaceModel) => (
            <div key={workspace.id}>
              <Link to={`/workspace/${workspace.id}`}>
                {workspace.displayName}{" "}
              </Link>

              <button
                onClick={() => {
                  console.log("Deleting workspace...");
                }}
              >
                X
              </button>
            </div>
          ))}
      </div>
      <h2>Create a new board</h2>
      <input
        type="text"
        placeholder="Board name"
        value={boardName}
        onChange={(e) => setBoardName(e.target.value)}
      />
      <button onClick={handleCreateBoard}>Create</button>
      <h2>Your boards</h2>
      <div className="flex">
        {" "}
        {boards &&
          boards.map((board: BoardModel, index: number) => (
            <div key={index}>
              <Link to={`/board/${board.id}`}>{board.name}</Link>
              <button
                onClick={() => {
                  deleteBoardMutation.mutate(board.id, {
                    onSuccess: () => {
                      refetchBoards();
                    },
                  });
                }}
              >
                Delete
              </button>
            </div>
          ))}{" "}
      </div>
    </div>
  );
}
