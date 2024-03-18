/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect } from "react";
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
// import { useEffect } from "react";

const apiKey: string = import.meta.env.VITE_APP_TRELLO_API_KEY ?? "";
const token: string = import.meta.env.VITE_APP_TOKEN ?? "";

export default function Task({
  id,
  name,
  idList,
  handleOnDragStart,
  handleOnDragOver,
}: TaskModel) {
  const [size, setSize] = React.useState(null);
  const [data, setData] = useState<TaskModel | null>(null);
  const handleOpen = (value: any) => setSize(value);
  const [open, setOpen] = React.useState(false);
  const handleOpend = () => setOpen((cur) => !cur);
  const [inputValue, setInputValue] = useState<string>(""); // Valeur initiale vide

  useEffect(() => {
    console.log("Task", id, name, idList);
  }, []);

  const getData = async () => {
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
      setInputValue(data.desc);
      return data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  };
  const putData = async (description: string) => {
    try {
      const res = await fetch(
        `https://api.trello.com/1/card/${id}/?key=${apiKey}&token=${token}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            desc: description,
          }),
        }
      );
      if (!res.ok) {
        throw new Error("Network response was not ok");
      }
      getData();
      return data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  return (
    <div
      className="Task"
      draggable
      onDragStart={(event) => handleOnDragStart(event, id)}
      onDragOver={handleOnDragOver}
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
              getData();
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
                  <div className="grid grid-rows-2 grid-cols-2 gap-4">
                    <Typography
                      variant="h5"
                      color="gray"
                      className="mb-2"
                      placeholder={undefined}
                    >
                      Description
                    </Typography>
                    <p className="row-start-2 row-span-2">{data.desc}</p>
                    <div className="grid justify-items-end row-start-2 row-span-2">
                      <Button
                        onClick={handleOpend}
                        placeholder={undefined}
                        className=" rounded-full h-10 hover:bg-gray2 text-gray items-center borde:none hover:border-gray2 flex gap-2 focus:outline-none"
                      >
                        change
                      </Button>
                      <Dialog
                        size="lg"
                        open={open}
                        handler={handleOpend}
                        className="bg-transparent shadow-none"
                        placeholder={undefined}
                      >
                        <Card
                          className="mx-auto w-full max-w-[24rem] text-gray"
                          placeholder={undefined}
                        >
                          <CardBody
                            className="flex flex-col gap-4"
                            placeholder={undefined}
                          >
                            <Typography
                              variant="h4"
                              color="blue-gray"
                              placeholder={undefined}
                            >
                              Edit description
                            </Typography>
                            <div>
                              <input
                                type="text"
                                className="border border-gray-300 rounded-md px-4 py-2 w-full bg-white"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                              />
                            </div>
                          </CardBody>
                          <CardFooter placeholder={undefined}>
                            <div className="grid justify-items-center">
                              <Button
                                variant="gradient"
                                className=" rounded-full h-10 hover:bg-gray2 text-gray items-center borde:none hover:border-gray2 flex gap-2 focus:outline-none"
                                onClick={() => {
                                  putData(inputValue);
                                  // Faites ce que vous voulez avec la valeur de l'input ici, par exemple :
                                  // Envoyer la valeur modifiée au serveur, mettre à jour l'état local, etc.
                                  console.log(
                                    "Valeur de l'input validée :",
                                    inputValue
                                  );
                                  handleOpend(); // Fermer le dialogue après validation
                                }}
                                placeholder={undefined}
                              >
                                change
                              </Button>
                            </div>
                          </CardFooter>
                        </Card>
                      </Dialog>
                      <></>
                    </div>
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
    </div>
  );
}
