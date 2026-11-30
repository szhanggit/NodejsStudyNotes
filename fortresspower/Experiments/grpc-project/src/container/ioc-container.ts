import { Container } from 'inversify';
import { Weapon } from '../interfaces/Weapon';
import { Armor } from '../interfaces/Armor';
import { Sword } from '../implementations/Sword';
import { SteelArmor } from '../implementations/SteelArmor';
import { Knight } from '../entities/Knight';

// Create container instance
const container = new Container();

// Bind interfaces to implementations
container.bind<Weapon>('Weapon').to(Sword);
container.bind<Armor>('Armor').to(SteelArmor);
container.bind<Knight>(Knight).to(Knight);

export { container };