import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

type Operator = '+' | '-' | '*' | '/';

const OPERATOR_SYMBOLS: Record<Operator, string> = {
  '+': '+',
  '-': '−',
  '*': '×',
  '/': '÷',
};

const MAX_DIGITS = 12;
const MAX_PRECISION = 12;

@Component({
  selector: 'app-calculadora',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './calculadora.html',
  styleUrl: './calculadora.css',
})
export class Calculadora {
  protected readonly display = signal('0');
  protected readonly expression = signal('');

  private readonly accumulator = signal<number | null>(null);
  private readonly pendingOperator = signal<Operator | null>(null);
  private readonly startNewEntry = signal(true);
  private readonly hasError = signal(false);

  protected pressDigit(digit: string): void {
    if (this.hasError()) {
      this.reset();
    }

    const current = this.display();

    if (this.startNewEntry()) {
      this.display.set(digit);
      this.startNewEntry.set(false);
      return;
    }

    if (countDigits(current) >= MAX_DIGITS) {
      return;
    }

    this.display.set(current === '0' ? digit : current + digit);
  }

  protected pressDecimalPoint(): void {
    if (this.hasError()) {
      this.reset();
    }

    if (this.startNewEntry()) {
      this.display.set('0.');
      this.startNewEntry.set(false);
      return;
    }

    if (!this.display().includes('.')) {
      this.display.update((value) => `${value}.`);
    }
  }

  protected chooseOperator(operator: Operator): void {
    if (this.hasError()) {
      return;
    }

    const pending = this.pendingOperator();
    const value = this.currentValue();

    if (pending !== null && !this.startNewEntry()) {
      const result = evaluate(this.accumulator() ?? 0, value, pending);

      if (!this.showResult(result)) {
        return;
      }

      this.accumulator.set(result);
    } else if (this.accumulator() === null) {
      this.accumulator.set(value);
    }

    this.pendingOperator.set(operator);
    this.startNewEntry.set(true);
    this.expression.set(
      `${formatNumber(this.accumulator() ?? value)} ${OPERATOR_SYMBOLS[operator]}`,
    );
  }

  protected calculateResult(): void {
    const operator = this.pendingOperator();
    const accumulator = this.accumulator();

    if (this.hasError() || operator === null || accumulator === null) {
      return;
    }

    const value = this.currentValue();
    const result = evaluate(accumulator, value, operator);

    if (!this.showResult(result)) {
      return;
    }

    this.expression.set(
      `${formatNumber(accumulator)} ${OPERATOR_SYMBOLS[operator]} ${formatNumber(value)} =`,
    );
    this.accumulator.set(null);
    this.pendingOperator.set(null);
    this.startNewEntry.set(true);
  }

  protected removeLastDigit(): void {
    if (this.hasError()) {
      this.reset();
      return;
    }

    if (this.startNewEntry()) {
      return;
    }

    const next = this.display().slice(0, -1);
    this.display.set(next === '' || next === '-' ? '0' : next);
  }

  protected clearAll(): void {
    this.reset();
  }

  private currentValue(): number {
    const value = Number.parseFloat(this.display());
    return Number.isFinite(value) ? value : 0;
  }

  private showResult(value: number): boolean {
    if (!Number.isFinite(value)) {
      this.fail();
      return false;
    }

    this.display.set(formatNumber(value));
    this.startNewEntry.set(true);
    return true;
  }

  private fail(): void {
    this.display.set('Error');
    this.expression.set('');
    this.accumulator.set(null);
    this.pendingOperator.set(null);
    this.hasError.set(true);
    this.startNewEntry.set(true);
  }

  private reset(): void {
    this.display.set('0');
    this.expression.set('');
    this.accumulator.set(null);
    this.pendingOperator.set(null);
    this.startNewEntry.set(true);
    this.hasError.set(false);
  }
}

function evaluate(left: number, right: number, operator: Operator): number {
  switch (operator) {
    case '+':
      return left + right;
    case '-':
      return left - right;
    case '*':
      return left * right;
    case '/':
      return right === 0 ? Number.NaN : left / right;
  }
}

function formatNumber(value: number): string {
  if (!Number.isFinite(value)) {
    return 'Error';
  }

  const rounded = Number.parseFloat(value.toPrecision(MAX_PRECISION));
  return Object.is(rounded, -0) ? '0' : String(rounded);
}

function countDigits(value: string): number {
  return value.replace(/\D/g, '').length;
}
