import "@testing-library/jest-dom/vitest";

// jsdom은 Pointer Events API의 일부를 구현하지 않아 Radix UI(Select 등)의
// 포인터 상호작용이 실패한다. 테스트 환경에서만 최소 동작을 채워준다.
if (!Element.prototype.hasPointerCapture) {
  Element.prototype.hasPointerCapture = () => false;
}
if (!Element.prototype.setPointerCapture) {
  Element.prototype.setPointerCapture = () => {};
}
if (!Element.prototype.releasePointerCapture) {
  Element.prototype.releasePointerCapture = () => {};
}
if (!Element.prototype.scrollIntoView) {
  Element.prototype.scrollIntoView = () => {};
}
