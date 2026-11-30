import { injectable } from 'inversify';
import { Armor } from '../interfaces/Armor';

@injectable()
export class SteelArmor implements Armor {
    defend() {
        console.log("Block with steel armor!");
    }
}