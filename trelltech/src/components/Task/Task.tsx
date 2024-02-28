import "./Task.css";

type TaskProps = {
  id: number;
  title: string;
  body: string;
  laneId: number;
  handleOnDragStart: (event: React.DragEvent, id: number) => void;
};

export default function Task({
  id,
  title,
  body,
  // laneId,
  handleOnDragStart,
}: TaskProps) {
  return (
    <div
      className="Task"
      draggable
      onDragStart={(event) => handleOnDragStart(event, id)}
    >
      <h3>
        #{id}
        {title}
      </h3>
      <p>{body}</p>
    </div>
  );
}
