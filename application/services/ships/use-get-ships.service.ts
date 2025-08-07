import { useQuery } from '@tanstack/react-query';
import type { Ship } from 'core/entities/ship';
import type { ShipRepository } from 'core/repositories/ship.repository';

export const useGetShips = (repo: ShipRepository) => {
   return useQuery<Ship[], Error>({
      queryKey: ['ships'],
      queryFn: () => repo.getShips(),
   });
};