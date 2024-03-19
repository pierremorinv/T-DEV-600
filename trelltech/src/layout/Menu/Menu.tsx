import { Link } from "react-router-dom";
import useTable from "../../Services/FetchTables";
import { BoardModel } from "../../models/BoardModel";

export default function Menu() {
  const { data: tables } = useTable();
  console.log(tables);

  // Ajoutez cette ligne
  tables &&
    tables.forEach((table: BoardModel) =>
      console.log("Rendering link with shortLink:", table.shortLink)
    );

  return (
    <div className="bg-gray-800">
      <div className="flex justify-between items-center px-4 py-3">
        <div>
          <img
            className="h-8 w-auto"
            src="../../public/logo.png"
            alt="TrellTech"
          />
        </div>
        {tables &&
          tables.map(
            (table: BoardModel, index: number) => (
              console.log("L'id de la board est :" + table.shortLink),
              (
                <div key={index}>
                  <Link
                    to={`/board/${table.shortLink}`}
                    aria-current={table.current ? "page" : undefined}
                  >
                    {table.name}
                  </Link>
                </div>
              )
            )
          )}
      </div>
    </div>
  );
}
