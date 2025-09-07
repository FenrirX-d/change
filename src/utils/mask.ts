export function buildNumberMask(scale: number) {
  return {
    mask: Number as unknown as typeof Number,
    scale,
    signed: false,
    thousandsSeparator: ',',
    radix: '.',
    mapToRadix: [','],
    padFractionalZeros: false,
    normalizeZeros: true,
    min: 0,
  };
}