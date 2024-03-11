import "./Board.css";
<<<<<<< HEAD
import useBoards from "../../Services/FetchData";
=======
// import { useState } from "react";
import useBoards from "../../Services/FetchBoard";
import { LaneModel } from "../../models/LaneModel";
>>>>>>> 951227776fce783b6a50aaecd8c51c139a74484e
import Lane from "../Lane/Lane";
import { LaneModel } from "../../models/LaneModel";

// function handleOnDragStart(event: React.DragEvent, id: number) {
//   console.log("drag event started", { id });
//   event.dataTransfer.setData("id", id.toString());
// }

// function handleOnDragOver(event: React.DragEvent) {
//   event.preventDefault();
// }

export default function Board() {
  // function handleOnDrop(event: React.DragEvent, laneId: number) {
  //   const id = event.dataTransfer.getData("id");
  //   const task = Tasks.find((task) => task.id === Number(id));

  //   if (task) {
  //     const newTasks = Tasks.filter((t) => t.id !== parseInt(id));
  //     setTasks(newTasks.concat({ ...task, laneId: laneId }));
  //   }
  // }

  const { data, status } = useBoards();

  if (status === "loading") {
    return <div>Loading...</div>;
  }
  if (status === "error") {
    return <div>Error fetching</div>;
  }
  return (
    <div className="Board">
      {data &&
        data.map((board: LaneModel) => (
          <Lane key={board.id} title={board.name} /> // Use the Lane component as a value
        ))}
    </div>
  );
}
