/** Bytes are written as is, for assets such as `.lottie` archives. */
export type FileContents = string | Uint8Array;

/** One generated file, its path relative to the target's `outDir`. */
export type OutputFile<Contents extends FileContents = string> = {
  path: string;
  contents: Contents;
};

/**
 * The output contract. `emit` is a pure function of the model: no file system,
 * no network. It may be async only because svgr is.
 */
export type Target<Model, Contents extends FileContents = string> = {
  /** `css`, `js`, `tailwind`, `react-symbols`… */
  name: string;
  /** Workspace-relative folder the target writes to. */
  outDir: string;
  emit(model: Model): OutputFile<Contents>[] | Promise<OutputFile<Contents>[]>;
  /**
   * Which files under `outDir` the target owns, by relative path: owned files
   * it stops emitting are deleted. Defaults to the whole folder; narrow it when
   * hand-written files share the folder.
   */
  owns?: (relativePath: string) => boolean;
  /** Run prettier on the output (default). Off for files kept byte for byte, such as SVGs. */
  format?: boolean;
};
