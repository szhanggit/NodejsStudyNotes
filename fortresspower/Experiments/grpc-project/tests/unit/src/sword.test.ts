// @ts-nocheck
import { Sword } from '../../../src/implementations/Sword';

describe('Sword', () => {
  it('calls console.log when attacking', () => {
    const sword = new Sword();
    const logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

    sword.attack();

    expect(logSpy).toHaveBeenCalledWith('Swing sword!');
    logSpy.mockRestore();
  });
});

