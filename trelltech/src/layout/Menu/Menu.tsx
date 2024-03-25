import { Link } from "react-router-dom";
import { useState } from "react";
import useTable from "../../Services/WorkSpaces/FetchTables";
import { BoardModel } from "../../models/BoardModel";
import useWorkSpaces from "../../Services/WorkSpaces/FetchWorkSpaces";
import "./Menu.css";
import { WorkSpaceModel } from "../../models/WorkSpaceModel";
import { useCreateWorkSpace } from "../../Services/WorkSpaces/CreateWorkSpace";
import { useDeleteWorkSpace } from "../../Services/WorkSpaces/DeleteWorkSpace";

export default function Menu() {
  const { data: tables } = useTable();
  const { data: workspaces, refetch: refetchWorkSpaces } = useWorkSpaces();
  const createWorkSpaceMutation = useCreateWorkSpace();
  const deleteWorkSpaceMutation = useDeleteWorkSpace();
  const [workspaceName, setWorkspaceName] = useState("");

  const handleCreateWorkSpace = () => {
    if (workspaceName) {
      createWorkSpaceMutation.mutate(workspaceName, {
        onSuccess: () => {
          setWorkspaceName("");
          refetchWorkSpaces();
        },
      });
    }
  };

  const handleDeleteWorkSpace = (id: string) => {
    deleteWorkSpaceMutation.mutate(id, {
      onSuccess: () => {
        refetchWorkSpaces();
      },
    });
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
          <h2> Vos WorksSpaces</h2>
          {workspaces &&
            workspaces.map((workspace: WorkSpaceModel) => (
              <div key={workspace.id}>
                <Link to={`/workspace/${workspace.id}`}>
                  {workspace.displayName}{" "}
                </Link>
                <button
                  onClick={() => {
                    console.log("Delete workspace:", workspace.id);
                    handleDeleteWorkSpace(workspace.id);
                  }}
                >
                  X
                </button>
              </div>
            ))}
        </div>
        <div>
          <h2>Créer un workSpace</h2>
          <input
            type="text"
            placeholder="Nom du WorkSpace"
            value={workspaceName}
            onChange={(e) => setWorkspaceName(e.target.value)}
          />
          <button onClick={handleCreateWorkSpace}>Créer</button>
        </div>
      </div>
    </div>
  );
}
