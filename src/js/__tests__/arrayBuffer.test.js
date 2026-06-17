import { ArrayBufferConverter } from "../arrayBufferConverter";

function getBuffer() {
  const data = '{"data":{"user":{"id":1,"name":"Hitman","level":10}}}';
  return ((input) => {
    const buffer = new ArrayBuffer(data.length * 2);
    const bufferView = new Uint16Array(buffer);
    for (let i = 0; i < input.length; i++) {
      bufferView[i] = input.charCodeAt(i);
    }
    return buffer;
  })(data);
}

describe("Класс ArrayBufferConverter", () => {
  let converter;
  const originalData = '{"data":{"user":{"id":1,"name":"Hitman","level":10}}}';

  beforeEach(() => {
    converter = new ArrayBufferConverter();
    converter.load(getBuffer());
  });

  it("должен корректно преобразовывать ArrayBuffer в строку", () => {
    expect(converter.toString()).toBe(originalData);
  });

  it("должен выбрасывать ошибку при вызове toString без предварительной загрузки", () => {
    const emptyConverter = new ArrayBufferConverter();
    expect(() => emptyConverter.toString()).toThrowError(
      "Буфер не загружен. Сначала вызовите метод load()."
    );
  });
});
