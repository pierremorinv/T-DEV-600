/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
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

const apiKey: string = import.meta.env.VITE_APP_TRELLO_API_KEY ?? "";
const token: string = import.meta.env.VITE_APP_TOKEN ?? "";

export default function Task({
  id,
  name,
  idList,
}: // body,
  // handleOnDragStart,
  TaskModel) {
  const [size, setSize] = React.useState(null);
  const [data, setData] = useState<TaskModel | null>(null);
  const handleOpen = (value: any) => setSize(value);
  useEffect(() => {
    console.log("Task", id, name, idList);
  }, []);

  const fetchData = async () => {
    try {
      const res = await fetch(
        `https://api.trello.com/1/card/${id}/?key=${apiKey}&token=${token}`
      );
      if (!res.ok) {
        throw new Error("Network response was not ok");
      }
      const data = await res.json();
      console.log(data);
      setData(data);
      return data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  return (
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
            {name}
          </Typography>
        </CardBody>
        <CardFooter className="pt-0" placeholder={undefined}>
          <Button
            onClick={() => {
              fetchData();
              handleOpen("lg");
            }}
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
                {data ? (
                  <div>
                    <p>{data.desc}</p>
                  </div>
                ) : (
                  <div>Loading... ",</div>
                )}
              </Typography>
            </DialogBody>
            <DialogFooter placeholder={undefined}>
              <Button
                variant="gradient"
                className=" rounded-full hover:bg-gray2 text-gray items-center borde:none hover:border-gray2 flex gap-2 focus:outline-none"
                onClick={() => handleOpen(null)}
                placeholder={undefined}
              >
                <span>Return</span>
              </Button>
            </DialogFooter>
          </Dialog>
        </CardFooter>
      </Card>
    </div >
  );
}
