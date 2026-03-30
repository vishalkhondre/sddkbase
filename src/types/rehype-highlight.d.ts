declare module 'rehype-highlight' {
  import type { Plugin } from 'unified';
  interface Options {
    detect?: boolean;
    languages?: Record<string, unknown>;
    subset?: string[] | false;
    aliases?: Record<string, string[]>;
  }
  const rehypeHighlight: Plugin<[Options?]>;
  export default rehypeHighlight;
}
