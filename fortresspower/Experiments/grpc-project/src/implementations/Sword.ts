import { injectable } from 'inversify';
import { Weapon } from '../interfaces/Weapon';

@injectable()
export class Sword implements Weapon {
    attack() {
        console.log("Swing sword!");
    }
}