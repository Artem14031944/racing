import Phaser from 'phaser';
import { DIFFICULTY, VARIANTS_LAPS } from '../configs/bots';

export default class Bot {
  constructor(scene, map, carConfig, difficulty = DIFFICULTY.MEDIUM) {
    this.scene = scene;
    this.map = map;
    this.carConfig = carConfig;
    
    this.speed = difficulty.maxSpeed; 

    this.waypointsList = VARIANTS_LAPS.map(path => this.cleanWaypoints(path));
    
    this.currentWaypointsIndex = Math.floor(Math.random() * this.waypointsList.length);
    this.waypoints = this.waypointsList[this.currentWaypointsIndex];
    
    this.currentPointIndex = 0;
    this.laps = 0;

    this.stuckFrames = 0;
    this.isRecovering = false;
    this.recoveryDirection = 1;

    this.isTransitioning = false;
    this.transitionFrames = 0;
    this.transitionDuration = 30;

    this.createCar();
  }

  cleanWaypoints(path) {
    if (!path || path.length === 0) return [];
    const cleaned = [path[0]];
    for (let i = 1; i < path.length; i++) {
      const current = path[i];
      const previous = cleaned[cleaned.length - 1];
      if (current.x === previous.x && current.y === previous.y) continue;
      cleaned.push(current);
    }
    return cleaned;
  }

  createCar() {
    const { x, y } = this.map.getEnemyPosition();
    this.car = this.scene.matter.add.sprite(x, y, 'objects', this.carConfig.sprite);
    this.car.setFixedRotation(true);
    
    this.car.on('lap', (lap) => {
      this.laps = lap;
      
      if (this.waypointsList.length > 1) {
        this.currentWaypointsIndex = (this.currentWaypointsIndex + 1) % this.waypointsList.length;
        this.waypoints = this.waypointsList[this.currentWaypointsIndex];
        this.currentPointIndex = this.findForwardPointIndex();
        
        this.isTransitioning = true;
        this.transitionFrames = 0;
      }
    });
  }

  findForwardPointIndex() {
    const carForwardX = Math.cos(this.car.rotation - Math.PI / 2);
    const carForwardY = Math.sin(this.car.rotation - Math.PI / 2);
    
    let bestIndex = 0;
    let minDistance = Infinity;

    const searchLimit = Math.min(15, this.waypoints.length);
    
    for (let i = 0; i < searchLimit; i++) {
      const point = this.waypoints[i];
      const toPointX = point.x - this.car.x;
      const toPointY = point.y - this.car.y;
      
  
      const dot = carForwardX * toPointX + carForwardY * toPointY;
      
      if (dot > -30) {
        const distance = Phaser.Math.Distance.Between(this.car.x, this.car.y, point.x, point.y);
        if (distance < minDistance) {
          minDistance = distance;
          bestIndex = i;
        }
      }
    }

    return bestIndex;
  }

  update() {
    if (!this.waypoints || this.waypoints.length === 0) return;

    const currentSpeed = Math.sqrt(this.car.body.velocity.x ** 2 + this.car.body.velocity.y ** 2);

    if (!this.isRecovering) {
      if (currentSpeed < 0.5) {
        this.stuckFrames++;
      } else {
        this.stuckFrames = 0;
      }

      if (this.stuckFrames > 45) {
        this.isRecovering = true;
        this.recoveryDirection = Math.random() > 0.5 ? 1 : -1;
      }

      const target = this.waypoints[this.currentPointIndex];
      const distance = Phaser.Math.Distance.Between(this.car.x, this.car.y, target.x, target.y);

      if (distance < 40) {
        this.currentPointIndex++;
        if (this.currentPointIndex >= this.waypoints.length) {
          this.currentPointIndex = 0;
          this.laps++;
          this.car.emit('lap', this.laps);
        }
      }

      const angleToTarget = Phaser.Math.Angle.Between(this.car.x, this.car.y, target.x, target.y);
      
      if (this.isTransitioning) {
        this.transitionFrames++;
        
        const currentAngle = this.car.rotation - Math.PI / 2;
        let angleDiff = angleToTarget - currentAngle;
        while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
        while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;

        const progress = this.transitionFrames / this.transitionDuration;
        const turnRate = 0.05 + progress * 0.15;
        
        if (Math.abs(angleDiff) > 0.1) {
          const newAngle = currentAngle + Math.sign(angleDiff) * Math.min(turnRate, Math.abs(angleDiff));
          this.car.setRotation(newAngle + Math.PI / 2);
        }

        const transitionSpeed = this.speed * (0.5 + progress * 0.5);
        const vec2 = new Phaser.Math.Vector2();
        vec2.setToPolar(this.car.rotation - Math.PI / 2, transitionSpeed);
        this.car.setVelocity(vec2.x, vec2.y);

        if (this.transitionFrames >= this.transitionDuration) {
          this.isTransitioning = false;
        }
      } else {
        this.car.setRotation(angleToTarget + Math.PI / 2);

        const vec2 = new Phaser.Math.Vector2();
        vec2.setToPolar(this.car.rotation - Math.PI / 2, this.speed);
        this.car.setVelocity(vec2.x, vec2.y);
      }

    } else {
      const reverseVec = new Phaser.Math.Vector2();
      reverseVec.setToPolar(this.car.rotation + Math.PI / 2, 5);
      this.car.setVelocity(reverseVec.x, reverseVec.y);

      if (currentSpeed > 2) {
        this.car.setVelocity(0, 0);
        this.car.setRotation(this.car.rotation + Phaser.Math.DegToRad(this.recoveryDirection * 60));
        this.currentPointIndex = (this.currentPointIndex + 1) % this.waypoints.length;
        this.isRecovering = false;
        this.stuckFrames = 0;
      }
    }
  }
}