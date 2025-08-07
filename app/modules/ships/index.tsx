import type { Ship } from "core/entities/ship";
import ShipCard from "./ship/Card";
type Props = {
   ships: Ship[]
}

function ShipsComponent({ ships }: Props) {
   return (
      <div className="p-4">
           <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold ">Marine Fleet</h1>
         </div>
         <p>Browse our comprehensive collection of marine vessels</p>
         <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {ships?.map((ship) => (
               <ShipCard key={ship.ship_id} ship={ship} />
            ))}
         </ul>
      </div>
   );
}

export default ShipsComponent;