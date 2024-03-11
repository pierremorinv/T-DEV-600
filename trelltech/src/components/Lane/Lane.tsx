import "./Lane.css";
// import Task from "../Task/Task";
// import { Card } from "@material-tailwind/react";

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
export default function Lane({ title }: { title: string }) {
  return (
    <div className="Lane">
      <h2>{title}</h2>
    </div>
  );
}
