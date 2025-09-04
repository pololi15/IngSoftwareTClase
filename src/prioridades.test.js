import prioridades from './prioridades';

describe('prioridades', () => {
  it('Ingresar cantidad de items y mostrar en pantalla lo ingresado (Botón mostrar)', () => {
    expect(prioridades(3, ['Tarea 1', 'Tarea 2', 'Tarea 3'])).toEqual(['Tarea 1', 'Tarea 2', 'Tarea 3']);
  });

    

});