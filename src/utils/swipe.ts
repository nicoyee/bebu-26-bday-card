export type SwipeOutcome = 'right' | 'left' | 'none';

export interface CardTransformMetrics {
  rotateDeg: number;
  likeOpacity: number;
  passOpacity: number;
}

export function evaluateSwipe(
  offsetX: number,
  velocityX: number,
  distanceThreshold = 110,
  velocityThreshold = 420
): SwipeOutcome {
  if (offsetX >= distanceThreshold || (offsetX > 36 && velocityX >= velocityThreshold)) {
    return 'right';
  }
  if (offsetX <= -distanceThreshold || (offsetX < -36 && velocityX <= -velocityThreshold)) {
    return 'left';
  }
  return 'none';
}

export function computeCardTransform(offsetX: number, clampRange = 140): CardTransformMetrics {
  const safeRange = Math.max(1, clampRange);
  const clamped = Math.max(-safeRange, Math.min(safeRange, offsetX));
  const rotateDeg = (clamped / safeRange) * 10;
  const likeOpacity = offsetX > 12 ? Math.min(1, (offsetX - 12) / (safeRange * 0.7)) : 0;
  const passOpacity = offsetX < -12 ? Math.min(1, (-offsetX - 12) / (safeRange * 0.7)) : 0;

  return {
    rotateDeg: Number(rotateDeg.toFixed(2)),
    likeOpacity: Number(likeOpacity.toFixed(2)),
    passOpacity: Number(passOpacity.toFixed(2)),
  };
}
