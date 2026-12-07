// wawoff2 ships without types. Its decompressor turns WOFF2 bytes into a TTF/OTF buffer.
declare module "wawoff2/decompress.js" {
  export default function decompress(buffer: Uint8Array): Promise<Uint8Array>;
}
