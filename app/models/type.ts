export type Arg = string | { op: ">" | "1>" }; // might expand to include other operators later

export type RedirectArg = {
  input: string[];
  op: ">" | "1>" | "2>";
  filePath: string;
};

export interface ExecFileError extends Error {
  code?: string | number;
  stdout?: string;
  stderr?: string;
}
