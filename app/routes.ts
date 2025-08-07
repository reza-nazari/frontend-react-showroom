import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
   index("./routes/ships.tsx"),
   route("ships/:shipId", "./routes/ship.tsx"),
] satisfies RouteConfig;
