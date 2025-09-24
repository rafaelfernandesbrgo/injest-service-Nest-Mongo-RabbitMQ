export function delay(customMs?: number): Promise<void> {
  const delayMs =
    customMs ?? parseInt(process.env.PROCESSING_DELAY_MS || '1000', 10);

  return new Promise((resolve) => {
    setTimeout(resolve, delayMs);
  });
}
