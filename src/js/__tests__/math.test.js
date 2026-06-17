import { Magician } from '../magician'; 
import { Daemon } from '../daemon';

describe("Проверка механики урона", () => {
  describe("Класс Magician", () => {
    it("Должен наносить полный урон на расстоянии 0 без дурмана", () => {
      const mage = new Magician(100);
      expect(mage.attack).toBe(100);
    });

    it("Должен учитывать линейное падение урона на 2-й клетке без дурмана", () => {
      const mage = new Magician(100);
      mage.distance = 2;
      expect(mage.attack).toBe(80);
    });

    it("Должен применять дебафф дурмана на 2-й клетке", () => {
      const mage = new Magician(100);
      mage.distance = 2;
      mage.stoned = true;
      expect(mage.attack).toBe(75);
    });

    it("Должен возвращать 0, если урон становится отрицательным", () => {
      const weakMage = new Magician(10);
      weakMage.distance = 3;
      weakMage.stoned = true;
      expect(weakMage.attack).toBe(0);
    });
  });

  describe("Класс Daemon", () => {
    it("Должен работать аналогично Magician", () => {
      const daemon = new Daemon(100);
      daemon.distance = 4;
      daemon.stoned = true;

      expect(daemon.attack).toBe(50);
    });
  });
});
