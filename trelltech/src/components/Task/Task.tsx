/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import {
  Card,
  CardBody,
  Typography,
  CardFooter,
  Button,
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
} from "@material-tailwind/react";
import "./Task.css";
import { TaskModel } from "../../models/TaskModel";
import { useEffect } from "react";

export default function Task({
  id,
  name,
  laneId,
}: // body,
// handleOnDragStart,
TaskModel) {
  const [size, setSize] = React.useState(null);

  const handleOpen = (value: any) => setSize(value);
  useEffect(() => {
    console.log("Task", id, name, laneId);
  }, []);

  return (
    // <div className="Task">
    //   <p>
    //     <h2>{name}</h2>
    //   </p>
    // </div>
    <div
      className="Task"
      // draggable
      // onDragStart={(event) => handleOnDragStart(event, id)}
    >
      <Card
        className="mt-3 w-70 grid gap-y-0 grid-row-2 p-0 opacity-100"
        placeholder={undefined}
      >
        <CardBody placeholder={undefined}>
          <Typography
            variant="h5"
            color="gray"
            className="mt-1 text-gray pt-0"
            placeholder={undefined}
          >
            {/* {id} */}
            {name}
          </Typography>
        </CardBody>
        <CardFooter className="pt-0" placeholder={undefined}>
          <Button
            onClick={() => handleOpen("lg")}
            variant="gradient"
            className=" rounded-full hover:bg-gray2 text-gray items-center hover:border-gray2 flex gap-2 focus:outline-none"
            placeholder={undefined}
          >
            Read More
          </Button>
          <Dialog
            open={size === "lg"}
            handler={handleOpen}
            placeholder={undefined}
          >
            <DialogHeader
              placeholder={undefined}
              className="mt-1 text-gray pt-0"
            >
              {name}
            </DialogHeader>
            <DialogBody placeholder={undefined}>
              <Typography
                color="gray"
                className="mt-1 text-gray pt-0"
                placeholder={undefined}
              >
                fghj {laneId} {id}
                {/* {body} */}
              </Typography>
            </DialogBody>
            <DialogFooter placeholder={undefined}>
              <Button
                variant="gradient"
                className=" rounded-full hover:bg-gray2 text-gray items-center borde:none hover:border-gray2 flex gap-2 focus:outline-none"
<<<<<<< HEAD
                onClick={() => handleOpen(null)}
                placeholder={undefined}
              >
                <span>Confirm</span>
=======
                onClick={() => handleOpen(null)} placeholder={undefined}              >
                <span>Return</span>
>>>>>>> 951227776fce783b6a50aaecd8c51c139a74484e
              </Button>
            </DialogFooter>
          </Dialog>
        </CardFooter>
      </Card>
    </div>
  );
}
