import { cookie, Env, json, serverError, sessionUser } from "../../_lib/auth";
export async function onRequestGet({ request, env }: { request: Request; env: Env }) {
  try { return json({ user: await sessionUser(env,cookie(request)) }); }
  catch (error) { return serverError(error); }
}
