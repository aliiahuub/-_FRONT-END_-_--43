function calcY(x) {
  if (x === 1) {
    throw new Error("Ошибка: деление на ноль (x = 1)");
  }
  var numerator = Math.abs(x - 2);
  var denominator = Math.abs(x - 1);
  return numerator / denominator;
}
