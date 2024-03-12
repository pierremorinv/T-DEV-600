import "./Lane.css";
import useCards from "../../Services/FetchCards";
import Task from "../Task/Task";
import { TaskModel } from "../../models/TaskModel";
import { Card } from "@material-tailwind/react";

interface LaneProps {
  key: number;
  title: string;
  boardId: string;
  tasks: TaskModel[];
  handleOnDragStart: (event: React.DragEvent, id: number) => void;
  handleOnDragOver: (event: React.DragEvent) => void;
  handleOnDrop: (event: React.DragEvent, laneId: string) => void;
}

export default function Lane({
  title,
  boardId,
  handleOnDragOver,
  handleOnDrop,
  handleOnDragStart,
}: LaneProps) {
  const { data, status } = useCards();

  if (status === "loading") {
    return <div>Loading...</div>;
  }
  if (status === "error") {
    return <div>Error fetching data</div>;
  }
  return (
    <div
      className="Lane"
      onDragOver={handleOnDragOver}
      onDrop={(event) => handleOnDrop(event, boardId)}
    >
      <Card
        className="p-4 grid gap-y-0 bg-gray text-gray2"
        placeholder={undefined}
      >
        <h2>{title}</h2>
        {data ? (
          data
            .filter((card: TaskModel) => {
              return card.idList === boardId;
            })
            .map((card: TaskModel, i: number) => {
              return (

                <Task
                  key={i}
                  id={card.id}
                  name={card.name}
                  idList={card.idList}
                   desc={card.desc}
                  handleOnDragStart={handleOnDragStart}
                  handleOnDragOver={handleOnDragOver}
                  handleOnDrop={(event, laneId) =>
                    handleOnDrop(event, laneId.toString())
                  }
                />
              );
            })
        ) : (
          <div>Loading... ",</div>
        )}
      </Card>
    </div>
  );
}
