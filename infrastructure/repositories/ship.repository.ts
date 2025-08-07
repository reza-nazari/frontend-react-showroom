import axios from "axios";
import type { Ship } from "core/entities/ship";
import type { ShipRepository } from "core/repositories/ship.repository";
import type { ShipResponseDto } from "infrastructure/dtos/ship/get_ship_response";

export class ShipRepositoryImpl implements ShipRepository {
private BASE_URL: string = import.meta.env.VITE_REST_API_BASE_URL!;

   async getShips(): Promise<Ship[]> {
      const response = await axios.get<ShipResponseDto[]>(`${this.BASE_URL}/v3/ships`);
      return response.data.map(dto => this.mapToShip(dto));
   }

   async getShipById(id: string): Promise<Ship> {
      const response = await axios.get<ShipResponseDto>(`${this.BASE_URL}/v3/ships/${id}`);
      return this.mapToShip(response.data);
   }

   private mapToShip(dto: ShipResponseDto): Ship {
      return dto;
   }
}