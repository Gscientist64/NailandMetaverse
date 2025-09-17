import { LuDot } from "react-icons/lu";
import { Paths } from "./path";

// Only keep what's necessary, remove all dummy arrays
export const profileCommunityBtn = [
  {
    icon: LuDot,
    path: `${Paths.PROFILE_ROUTE}/created-community`,
    name: "Created community",
  },
  {
    icon: LuDot,
    path: `${Paths.PROFILE_ROUTE}/followed-community`,
    name: "Followed community",
  },
  { icon: LuDot, path: `${Paths.PROFILE_ROUTE}/posts`, name: "Posts" },
];

// All other dummy arrays removed
