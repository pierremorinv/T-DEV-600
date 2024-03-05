import {
  Card,
  CardBody,
  Typography,
  CardFooter,
  Button,
} from "@material-tailwind/react";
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
  //laneId,
  handleOnDragStart,
}: TaskProps) {
  return (
    <div
      className="Task"
      draggable
      onDragStart={(event) => handleOnDragStart(event, id)}
    >
      <Card className="mt-3 w-70 grid gap-y-0 grid-row-2 p-0" placeholder={undefined}>
        <CardBody placeholder={undefined}>
          <Typography variant="h5" color="gray" className="mt-1 text-gray pt-0" placeholder={undefined}>
            {id}
            {title}
          </Typography>
        </CardBody>
        <CardFooter className="pt-0" placeholder={undefined}>
          <Button variant="text" size="sm" className=" rounded-full hover:bg-gray2 text-gray items-center hover:border-gray2 flex gap-2" placeholder={undefined}>
            Read More

          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}