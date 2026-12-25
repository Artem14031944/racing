export const DIRECTIONS = Object.freeze({
  BACKWARD: -1,
  NONE: 0,
  FORWARD: 1,
});

export const TURNS = Object.freeze({
  LEFT: -1,
  NONE: 0,
  RIGHT: 1,
});

export const CAR_PHYSICS = Object.freeze({
  MAX_SPEED: 12,    
  ACCELERATION: 0.08,
  DECELERATION: 0.05,
  TURN_SPEED: 0.05,
  GRIP_ASPHALT: 0.3,
  GRIP_OFFROAD: 0.2,
});