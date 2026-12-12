import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Calculadora } from './calculadora';

describe('Calculadora', () => {
  let fixture: ComponentFixture<Calculadora>;
  let root: HTMLElement;

  const display = (): string => root.querySelector('output')?.textContent?.trim() ?? '';

  const press = (...labels: string[]): void => {
    for (const label of labels) {
      const button = Array.from(root.querySelectorAll('button')).find(
        (candidate) => candidate.textContent?.trim() === label,
      );

      if (!button) {
        throw new Error(`Button "${label}" not found`);
      }

      button.click();
      fixture.detectChanges();
    }
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Calculadora] }).compileComponents();
    fixture = TestBed.createComponent(Calculadora);
    root = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  it('starts at 0', () => {
    expect(display()).toBe('0');
  });

  it('adds two numbers', () => {
    press('2', '+', '3', '=');
    expect(display()).toBe('5');
  });

  it('subtracts two numbers', () => {
    press('9', '−', '4', '=');
    expect(display()).toBe('5');
  });

  it('multiplies two numbers', () => {
    press('6', '×', '7', '=');
    expect(display()).toBe('42');
  });

  it('divides two numbers', () => {
    press('8', '÷', '2', '=');
    expect(display()).toBe('4');
  });

  it('supports decimal numbers', () => {
    press('1', '.', '5', '+', '1', '=');
    expect(display()).toBe('2.5');
  });

  it('shows Error when dividing by zero', () => {
    press('5', '÷', '0', '=');
    expect(display()).toBe('Error');
  });

  it('recovers after an error', () => {
    press('5', '÷', '0', '=', '7');
    expect(display()).toBe('7');
  });

  it('clears everything with AC', () => {
    press('7', 'AC');
    expect(display()).toBe('0');
  });

  it('chains operations', () => {
    press('2', '+', '3', '×', '4', '=');
    expect(display()).toBe('20');
  });
});
