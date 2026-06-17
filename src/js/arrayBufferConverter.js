export class ArrayBufferConverter {
  constructor() {
    this.buffer = null;
  }

  load(buffer) {
    if (!(buffer instanceof ArrayBuffer)) {
      throw new Error("Аргумент должен быть объектом типа ArrayBuffer.");
    }
    this.buffer = buffer;
  }

  toString() {
    if (!this.buffer) {
      throw new Error("Буфер не загружен. Сначала вызовите метод load().");
    }

    const bufferView = new Uint16Array(this.buffer);

    return String.fromCharCode(...bufferView);
  }
}
