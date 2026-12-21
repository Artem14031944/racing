export const GRASS_FRICTION = 0.3;

export const ROAD_FRICTION = {
  road: 1,
  sand: 0.5,
  ground: 0.4,
};

export const LAYER_LIST = ['grass', 'road', 'sand', 'ground'];

export const MOVE_COLLISIONS_CONFIG = {
  'cone_down': {
    mass: 20,
    friction: 0.8,
    frictionStatic: 0.8,
    frictionAir: 0.2,
    bounce: 0.1,
  },
  'tires_red_alt': {
    mass: 80,
    friction: 1.2,
    frictionStatic: 1.5,
    frictionAir: 0.3,
    bounce: 0,
  },
  'tires_white_alt': {
    mass: 80,
    friction: 1.2,
    frictionStatic: 1.5,
    frictionAir: 0.3,
    bounce: 0,
  },
  'barrel_blue': {
    mass: 50,
    friction: 1.2,
    frictionStatic: 1.5,
    frictionAir: 0.25,
    bounce: 0.15,
  },
  'barrel_red': {
    mass: 50,
    friction: 1.2,
    frictionStatic: 1.5,
    frictionAir: 0.25,
    bounce: 0.15,
  },
  'barrier_white': {
    mass: 200,
    friction: 1.5,
    frictionStatic: 2.5,
    frictionAir: 1,
    bounce: 0,
  },
  'barrier_red': {
    mass: 200,
    friction: 1.5,
    frictionStatic: 2.5,
    frictionAir: 1,
    bounce: 0,
  },
  'barrier_white_race': {
    mass: 100,
    friction: 1.5,
    frictionStatic: 2.5,
    frictionAir: 1,
    bounce: 0,
  },
};


