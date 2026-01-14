import { formatPrice } from "../formatPrice";

describe("formatPrice", () => {
  it("should format price with two decimal places", () => {
    expect(formatPrice(10)).toBe("$10.00");
    expect(formatPrice(10.5)).toBe("$10.50");
    expect(formatPrice(10.567)).toBe("$10.57");
  });

  it("should handle zero price", () => {
    expect(formatPrice(0)).toBe("$0.00");
  });

  it("should handle negative prices", () => {
    expect(formatPrice(-10)).toBe("$-10.00");
    expect(formatPrice(-10.5)).toBe("$-10.50");
    expect(formatPrice(-10.567)).toBe("$-10.57");
  });

  it("should handle large prices", () => {
    expect(formatPrice(1000000)).toBe("$1000000.00");
    expect(formatPrice(1234567.89)).toBe("$1234567.89");
  });
});
