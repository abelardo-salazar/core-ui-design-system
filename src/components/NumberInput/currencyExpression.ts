export type ExpressionResult =
  | { ok: true; value: number }
  | { ok: false; error: 'division-by-zero' | 'syntax' };

const OPERATOR_RE = /[+\-*/×÷]/;

/**
 * Returns true if the expression contains at least one binary arithmetic operator
 * (ignoring a single leading unary sign).
 */
export function hasArithmeticOperator(expr: string): boolean {
  const trimmed = expr.trim();
  if (!trimmed) return false;
  const withoutLeadingSign = trimmed.replace(/^[+-]/, '');
  return OPERATOR_RE.test(withoutLeadingSign);
}

/**
 * Normalizes visual operators and decimal separators into a canonical form for parsing.
 * Handles `,` and `.` safely: if both appear, the last one is treated as the decimal separator;
 * if only `,` appears, it is treated as the decimal separator.
 */
function normalizeExpression(raw: string): string {
  const cleaned = raw
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/\s+/g, '');

  // Replace decimal/thousand separators token-by-token on numeric runs
  return cleaned.replace(/[\d.,]+/g, (num) => {
    const lastDot = num.lastIndexOf('.');
    const lastComma = num.lastIndexOf(',');
    if (lastDot !== -1 && lastComma !== -1) {
      if (lastComma > lastDot) {
        return num.replace(/\./g, '').replace(',', '.');
      }
      return num.replace(/,/g, '');
    }
    if (lastComma !== -1) {
      // Single comma → decimal separator; multiple commas → thousand separators
      const commaCount = (num.match(/,/g) ?? []).length;
      return commaCount === 1 ? num.replace(',', '.') : num.replace(/,/g, '');
    }
    return num;
  });
}

/**
 * Pure recursive-descent arithmetic parser supporting `+`, `-`, `*`, `/`, `×`, `÷`,
 * unary `+/-`, parentheses `(...)`, and decimal numbers (`.` or `,`).
 * Never uses `eval` or `new Function`.
 */
export function evaluateCurrencyExpression(raw: string): ExpressionResult {
  const input = normalizeExpression(raw);
  if (!input) {
    return { ok: false, error: 'syntax' };
  }

  let pos = 0;

  const peek = (): string | undefined => input[pos];
  const consume = (): string => input[pos++];

  let divisionByZero = false;

  const parseExpression = (): number | null => {
    let left = parseTerm();
    if (left === null) return null;

    while (peek() === '+' || peek() === '-') {
      const op = consume();
      const right = parseTerm();
      if (right === null) return null;
      left = op === '+' ? left + right : left - right;
    }

    return left;
  };

  const parseTerm = (): number | null => {
    let left = parseFactor();
    if (left === null) return null;

    while (peek() === '*' || peek() === '/') {
      const op = consume();
      const right = parseFactor();
      if (right === null) return null;
      if (op === '/') {
        if (right === 0) {
          divisionByZero = true;
          return null;
        }
        left /= right;
      } else {
        left *= right;
      }
    }

    return left;
  };

  const parseFactor = (): number | null => {
    const ch = peek();
    if (ch === '+') {
      consume();
      return parseFactor();
    }
    if (ch === '-') {
      consume();
      const val = parseFactor();
      return val === null ? null : -val;
    }
    if (ch === '(') {
      consume();
      const val = parseExpression();
      if (val === null || peek() !== ')') return null;
      consume();
      return val;
    }
    return parseNumber();
  };

  const parseNumber = (): number | null => {
    const start = pos;
    let hasDot = false;
    let hasDigit = false;

    while (pos < input.length) {
      const ch = input[pos];
      if (ch >= '0' && ch <= '9') {
        hasDigit = true;
        pos++;
      } else if (ch === '.' && !hasDot) {
        hasDot = true;
        pos++;
      } else {
        break;
      }
    }

    if (!hasDigit) return null;
    const num = Number(input.slice(start, pos));
    return Number.isFinite(num) ? num : null;
  };

  const result = parseExpression();
  if (divisionByZero) {
    return { ok: false, error: 'division-by-zero' };
  }
  if (result === null || pos !== input.length || !Number.isFinite(result)) {
    return { ok: false, error: 'syntax' };
  }

  return { ok: true, value: result };
}
