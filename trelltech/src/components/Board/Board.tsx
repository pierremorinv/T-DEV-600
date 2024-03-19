import { useState } from "react";
import "./Board.css";
import useBoards from "../../Services/FetchBoard";
import useCards from "../../Services/FetchCards"; // Suppose you have a service to fetch tasks
import Lane from "../Lane/Lane";
import { LaneModel } from "../../models/LaneModel";
import { TaskModel } from "../../models/TaskModel"; // Suppose you have a model for tasks
import { useParams } from "react-router-dom";

export default function Board() {
  const [Tasks, setTasks] = useState<TaskModel[]>([]);

  const { shortLink = "defaultShortLink" } = useParams<{ shortLink: string }>();
  console.log("Board ID:", shortLink); // Log the board ID
  const { data: lanes, status: lanesStatus } = useBoards(shortLink);
  console.log("Lanes:", lanes); // Log the lanes data
  const {
    data: tasks,
    status: tasksStatus,
    refetch: refetchTasks,
  } = useCards(shortLink);
  console.log("Tasks:", tasks); // Log the tasks data
  const apiKey: string = import.meta.env.VITE_APP_TRELLO_API_KEY ?? "";
  const token: string = import.meta.env.VITE_APP_TOKEN ?? "";

  // useEffect(() => {
  //   if (tasksStatus === "success") {
  //     setTasks(tasks);
  //   }
  // });
  const updateTask = (id: string, laneId: string) => {
    const url = `https://api.trello.com/1/cards/${id}?key=${apiKey}&token=${token}`;
    return fetch(url, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        idList: laneId,
      }),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json(); // This returns a promise
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  };

  function handleOnDragStart(event: React.DragEvent, id: number) {
    console.log("dragging", id);
    event.dataTransfer.setData("id", id.toString());
  }

  function handleOnDragOver(event: React.DragEvent) {
    console.log("dragging over");
    event.preventDefault();
  }

  function handleOnDrop(event: React.DragEvent, laneId: string) {
    console.log("dropping on the lane n°", laneId);
    const id = event.dataTransfer.getData("id");
    const task = Tasks.find((task) => task.id.toString() === id);

    if (task) {
      console.log("Task found", task);
      const newTasks = Tasks.map((t) =>
        t.id === task.id ? { ...t, idList: laneId } : t
      );
      setTasks(newTasks);
    }

    updateTask(id, laneId).then((data) => {
      console.log("Success:", data);
      refetchTasks();
    });
  }

  if (lanesStatus === "loading" || tasksStatus === "loading") {
    return <div>Loading...</div>;
  }
  if (lanesStatus === "error" || tasksStatus === "error") {
    return <div>Error fetching</div>;
  }
  const lanesArray = Array.isArray(lanes) ? lanes : [lanes];

  return (
    <div className="Board">
      {lanesArray &&
        lanesArray.map((lane: LaneModel, i: number) => (
          <Lane
            key={i}
            id={lane.id}
            boardId={shortLink}
            LaneId={lane.id} // Ajoutez cette ligne
            title={lane.name}
            tasks={Tasks.filter((task) => task.idList === lane.id)} // Utilisez lane.id ici
            handleOnDragStart={handleOnDragStart}
            handleOnDragOver={handleOnDragOver}
            handleOnDrop={(event) => handleOnDrop(event, lane.id)} // Utilisez lane.id ici
          />
        ))}
    </div>
  );
}
