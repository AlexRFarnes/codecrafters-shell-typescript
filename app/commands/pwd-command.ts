import path from "node:path";

export default async function pwd(args: string[]) {
  console.log(path.resolve());
  return;
}
