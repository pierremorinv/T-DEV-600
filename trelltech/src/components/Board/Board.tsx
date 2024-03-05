import "./Board.css";
import { useState } from "react";
import Lane from "../Lane/Lane";
const Lanes = [
  {
    id: 1,
    title: "To Do",
  },
  {
    id: 2,
    title: "In Progress",
  },
  {
    id: 3,
    title: "Review",
  },
  {
    id: 4,
    title: "Done",
  },
];
function handleOnDragStart(event: React.DragEvent, id: number) {
  console.log("drag event started", { id });
  event.dataTransfer.setData("id", id.toString());
}

function handleOnDragOver(event: React.DragEvent) {
  event.preventDefault();
}

export default function Board() {
  const [Tasks, setTasks] = useState([
    {
      id: 1,
      title: "Task 1",
      body: "Lorem sium asdertt szz 1",
      laneId: 1,
    },
    {
      id: 2,
      title: "Task 2",
      body: "Lorem ipsum vvvv sium asdertt szz 2",
      laneId: 1,
    },
    {
      id: 3,
      title: "Task 3",
      body: "Lorem saafffium asdertt szz 3",
      laneId: 2,
    },
    {
      id: 4,
      title: "Task 4",
      body: "Lorem uyyttrr  sium ertt szz 4",
      laneId: 3,
    },
    {
      id: 5,
      title: "Task 5",
      body: "Lorem sium ertt szz 5",
      laneId: 4,
    },
  ]);

  function handleOnDrop(event: React.DragEvent, laneId: number) {
    const id = event.dataTransfer.getData("id");
    const task = Tasks.find((task) => task.id === Number(id));

    if (task) {
      const newTasks = Tasks.filter((t) => t.id !== parseInt(id));
      setTasks(newTasks.concat({ ...task, laneId: laneId }));
    }
  }

  return (
    <div className="Board">
      {Lanes.map((lane) => {
        return (
          <Lane
            key={lane.id}
            id={lane.id}
            title={lane.title}
            tasks={Tasks.filter((task) => task.laneId === lane.id)}
            handleOnDragStart={handleOnDragStart}
            handleOnDragOver={handleOnDragOver}
            handleOnDrop={handleOnDrop}
          />
        );
      })}
    </div>
  );
}
