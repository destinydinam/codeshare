// File detection utilities for CodeShare
// Maps file extensions to programming languages for syntax highlighting

// Comprehensive mapping of file extensions to programming languages
const languageMap: Record<string, string> = {
  // JavaScript and TypeScript
  js: "javascript",
  jsx: "javascript",
  ts: "typescript",
  tsx: "typescript",

  // Python
  py: "python",
  pyw: "python",
  pyi: "python",

  // Java
  java: "java",
  class: "java",

  // C and C++
  c: "c",
  cpp: "cpp",
  cc: "cpp",
  cxx: "cpp",
  h: "cpp",
  hpp: "cpp",

  // C#
  cs: "csharp",

  // Go
  go: "go",

  // Rust
  rs: "rust",

  // PHP
  php: "php",
  phtml: "php",

  // Ruby
  rb: "ruby",
  erb: "ruby",

  // Swift
  swift: "swift",

  // Kotlin
  kt: "kotlin",
  kts: "kotlin",

  // Scala
  scala: "scala",
  sc: "scala",

  // HTML and CSS
  html: "html",
  htm: "html",
  css: "css",
  scss: "scss",
  sass: "sass",
  less: "less",

  // Markup and data
  xml: "xml",
  json: "json",
  yaml: "yaml",
  yml: "yaml",
  toml: "toml",
  ini: "ini",
  cfg: "ini",
  conf: "ini",

  // Shell scripts
  sh: "bash",
  bash: "bash",
  zsh: "bash",
  fish: "bash",
  ps1: "powershell",

  // SQL
  sql: "sql",

  // R
  r: "r",
  R: "r",

  // MATLAB
  m: "matlab",

  // Lua
  lua: "lua",

  // Perl
  pl: "perl",
  pm: "perl",

  // Haskell
  hs: "haskell",
  lhs: "haskell",

  // Erlang
  erl: "erlang",
  hrl: "erlang",

  // Elixir
  ex: "elixir",
  exs: "elixir",

  // Clojure
  clj: "clojure",
  cljs: "clojure",

  // F#
  fs: "fsharp",
  fsx: "fsharp",

  // Dart
  dart: "dart",

  // Assembly
  asm: "assembly",
  s: "assembly",

  // Docker
  dockerfile: "dockerfile",
  Dockerfile: "dockerfile",

  // Makefile
  makefile: "makefile",
  Makefile: "makefile",
  mk: "makefile",

  // Config files
  gitignore: "gitignore",
  gitattributes: "gitattributes",
  editorconfig: "editorconfig",

  // Documentation
  md: "markdown",
  markdown: "markdown",
  txt: "text",
  log: "text",

  // Other common formats
  csv: "csv",
  tsv: "csv",
  diff: "diff",
  patch: "diff",
};

/**
 * Get programming language from filename
 * @param filename - The filename to analyze
 * @returns The programming language or 'text' if not recognized
 */
export function getLanguageFromFilename(filename: string): string {
  // Add null/undefined check
  if (!filename || typeof filename !== "string") {
    return "text";
  }

  // Extract file extension
  const extension = filename.split(".").pop()?.toLowerCase();

  if (!extension) {
    return "text";
  }

  // Check if extension is in our language map
  const language = languageMap[extension];

  // Return the language or 'text' as fallback
  return language || "text";
}

/**
 * Check if a file is a valid code file
 * @param filename - The filename to check
 * @returns True if the file is a recognized code file
 */
export function isValidCodeFile(filename: string): boolean {
  // Add null/undefined check
  if (!filename || typeof filename !== "string") {
    return false;
  }

  const language = getLanguageFromFilename(filename);
  return language !== "text";
}

/**
 * Get file extension from filename
 * @param filename - The filename to extract extension from
 * @returns The file extension (without dot) or empty string
 */
export function getFileExtension(filename: string): string {
  // Add null/undefined check
  if (!filename || typeof filename !== "string") {
    return "";
  }

  const parts = filename.split(".");
  return parts.length > 1 ? parts.pop()?.toLowerCase() || "" : "";
}

/**
 * Check if file is a binary file based on extension
 * @param filename - The filename to check
 * @returns True if the file is likely binary
 */
export function isBinaryFile(filename: string): boolean {
  // Add null/undefined check
  if (!filename || typeof filename !== "string") {
    return false;
  }

  const binaryExtensions = [
    "exe",
    "dll",
    "so",
    "dylib",
    "bin",
    "obj",
    "o",
    "a",
    "zip",
    "tar",
    "gz",
    "bz2",
    "xz",
    "7z",
    "rar",
    "jpg",
    "jpeg",
    "png",
    "gif",
    "bmp",
    "svg",
    "ico",
    "mp3",
    "mp4",
    "avi",
    "mov",
    "wmv",
    "flv",
    "webm",
    "pdf",
    "doc",
    "docx",
    "xls",
    "xlsx",
    "ppt",
    "pptx",
    "db",
    "sqlite",
    "sqlite3",
  ];

  const extension = getFileExtension(filename);
  return binaryExtensions.includes(extension);
}
