import { inject, injectable } from 'inversify';
import { Weapon } from '../interfaces/Weapon';
import { Armor } from '../interfaces/Armor';

@injectable()
export class Knight {
    constructor(
        @inject('Weapon') private weapon: Weapon,
        @inject('Armor') private armor: Armor
    ) {}

    battle() {
        console.log('Knight prepares for battle!');
        this.armor.defend();
        this.weapon.attack();
        console.log('Battle completed!');
    }

    // Additional methods
    inspectGear() {
        console.log('Knight inspects gear:');
        this.weapon.attack();
        this.armor.defend();
    }
}