import type { Ship } from "core/entities/ship";

export interface ShipRepository {
  getShips: () => Promise<Ship[]>;
  getShipById: (id: string) => Promise<Ship>;
}