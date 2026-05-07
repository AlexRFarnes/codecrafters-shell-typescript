export type Arg = string | { op: ">" | "1>" }; // might expand to include other operators later

export type RedirectArg = { input: string[]; op: ">" | "1>"; filePath: string };
