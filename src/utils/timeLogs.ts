export function endTime(startTime: number) {
  const endTime = Date.now();
  const totalTime = endTime - startTime;
  return { totalTime, endTime };
}

export function logTotalTime(startTime: number, message = "") {
  const totalTime = endTime(startTime).totalTime;
  console.info(`${message}\nTotal time: ${totalTime}ms`);
}
