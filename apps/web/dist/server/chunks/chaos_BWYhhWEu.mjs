let failureUntil = 0;
function simulateFailure(durationSeconds = 30) {
  failureUntil = Date.now() + durationSeconds * 1e3;
}
function isFailing() {
  return Date.now() < failureUntil;
}
function resetFailure() {
  failureUntil = 0;
}
function getFailureRemainingSeconds() {
  return Math.max(0, Math.ceil((failureUntil - Date.now()) / 1e3));
}

export { getFailureRemainingSeconds as g, isFailing as i, resetFailure as r, simulateFailure as s };
