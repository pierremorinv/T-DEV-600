import { Link } from "react-router-dom";
import { useState } from "react";
import useTable from "../../Services/WorkSpaces/FetchTables";
import { BoardModel } from "../../models/BoardModel";
import useWorkSpaces from "../../Services/WorkSpaces/FetchWorkSpaces";
import "./Menu.css";
import { WorkSpaceModel } from "../../models/WorkSpaceModel";
import { useCreateWorkSpace } from "../../Services/WorkSpaces/CreateWorkSpace";
import { useDeleteWorkSpace } from "../../Services/WorkSpaces/DeleteWorkSpace";
import { Button, Card, CardBody, Typography } from "@material-tailwind/react";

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
    <div className="bg-gray-800 text-white min-h-screen">
      <div className="flex items-center px-4 py-3">
        <div className="menu-list-boards w-1/2">
          <h2 className="text-xl font-semibold mb-4">Vos WorksSpaces</h2>
          {workspaces &&
            workspaces.map((workspace: WorkSpaceModel) => (
              <div key={workspace.id} className="mb-2">
                <Link
                  to={`/workspace/${workspace.id}`}
                  className="text-blue-300 hover:underline"
                >
                  {workspace.displayName}{" "}
                </Link>
                <button
                  onClick={() => {
                    console.log("Delete workspace:", workspace.id);
                    handleDeleteWorkSpace(workspace.id);
                  }}
                  className="ml-2 bg-red-500 text-white px-2 py-1 rounded hover:bg-red-700"
                >
                  X
                </button>
              </div>
            ))}
        </div>
        <div className="w-1/2 ml-4">
          <Card
            className="mx-auto w-full max-w-[24rem] text-gray"
            placeholder={undefined}
          >
            <CardBody
              className="flex flex-col gap-4"
              placeholder={undefined}
            >
              <Typography
                variant="h4"
                color="blue-gray"
                placeholder={undefined}
              >
                Créer un workSpace
              </Typography>
              <div>
                <input
                  type="text"
                  className="border border-gray-300 rounded-md mb-5 px-4 py-2 w-full bg-white"
                  value={workspaceName}
                  onChange={(e) =>
                    setWorkspaceName(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleCreateWorkSpace();
                    }
                  }}
                />
                <Button
                  variant="gradient"
                  className=" rounded-full h-10 hover:bg-gray2 text-gray items-center borde:none hover:border-gray2 flex gap-2 focus:outline-none"
                  onClick={() => {
                    { handleCreateWorkSpace() }
                  }}
                  placeholder={undefined}
                >
                  Créer
                </Button>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}

{/* <h2 className="text-xl font-semibold mb-4">Créer un workSpace</h2>
          <input
            type="text"
            placeholder="Nom du WorkSpace"
            value={workspaceName}
            onChange={(e) => setWorkspaceName(e.target.value)}
            className="p-2 border border-gray-300 rounded mb-2 w-full text-gray"
          />
          <button
            onClick={handleCreateWorkSpace}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Créer
          </button> */}