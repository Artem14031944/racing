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
  MAX_SPEED: 14,    
  ACCELERATION: 0.15,
  DECELERATION: 0.1,
  TURN_SPEED: 0.05,
  GRIP_ASPHALT: 0.20,
  GRIP_OFFROAD: 0.05,
});