export function formatOMR(amount: number): string {
  return `OMR ${amount.toFixed(3)}`;
}

export const FREE_SHIPPING_THRESHOLD_OMR = 65;
export const STANDARD_SHIPPING_OMR = 2.5;
