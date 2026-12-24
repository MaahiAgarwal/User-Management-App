import {
  DELETE as deleteUser,
  GET as getUser,
  PATCH as patchUser,
  PUT as putUser,
} from "./api.users.id.route";

export const GET = getUser;
export const PATCH = patchUser;
export const PUT = putUser;
export const DELETE = deleteUser;
