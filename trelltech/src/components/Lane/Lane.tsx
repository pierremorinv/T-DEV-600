import "./Lane.css";
import useCards from "../../Services/FetchCards";
import Task from "../Task/Task";
import { TaskModel } from "../../models/TaskModel";
import { Card } from "@material-tailwind/react";
import { useEffect } from "react";

// type LaneProps = {
//   id: number;
//   title: string;
//   tasks: {
//     id: number;
//     title: string;
//     body: string;
//     laneId: number;
//   }[];
//   handleOnDragStart: (event: React.DragEvent, id: number) => void;
//   handleOnDragOver: (event: React.DragEvent) => void;
//   handleOnDrop: (event: React.DragEvent, laneId: number) => void;
// };

// export default function Lane({
//   id,
//   title,
//   tasks,
//   handleOnDragStart,
//   handleOnDragOver,
//   handleOnDrop,
// }: LaneProps) {
//   return (
//     <div
//       className="Lane"
//       onDragOver={handleOnDragOver}
//       onDrop={(event) => handleOnDrop(event, id)}
//     >
//       <Card
//         className="p-4 grid gap-y-0 bg-gray text-gray2"
//         placeholder={undefined}
//       >
//         <h2>{title}</h2>
//         <div>
//           {tasks.map((task) => {
//             return (
//               <Task
//                 key={task.id}
//                 id={task.id}
//                 title={task.title}
//                 body={task.body}
//                 laneId={task.laneId}
//                 handleOnDragStart={handleOnDragStart}
//               />
//             );
//           })}
//         </div>
//       </Card>
//     </div>
//   );
// }

interface LaneProps {
  title: string;
  boardId: string;
}

export default function Lane({ title, boardId }: LaneProps) {
  const { data, status } = useCards();

  useEffect(() => {
    console.log("Ladataaaane");
    console.log(data);
    console.log(boardId);
  }, [data]);

  if (status === "loading") {
    return <div>Loading...</div>;
  }
  if (status === "error") {
    return <div>Error fetching data</div>;
  }
  return (
    <div className="Lane">
      <Card
        className="p-4 grid gap-y-0 bg-gray text-gray2"
        placeholder={undefined}
      >
        <h2>{title}</h2>
        {data ? (
          data
            .filter((card: TaskModel) => {
              console.log(card.idList + " compared with " + boardId);
              return card.idList === boardId;
            })
            .map((card: TaskModel) => {
              console.log(boardId);
              return (
                <Task id={card.id} name={card.name} idList={card.idList} desc={card.desc} />
              );
            })
        ) : (
          <div>Loading... ",</div>
        )}
      </Card>
    </div>
  );
}
