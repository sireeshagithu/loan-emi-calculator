import React, { useMemo, useState } from 'react';

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

function calculateLoan(principal, annualRate, years) {
  const months = years * 12;
  const monthlyRate = annualRate / 12 / 100;

  // For a zero-interest loan, the principal is divided equally.
  const emi = monthlyRate === 0
    ? principal / months
    : (principal * monthlyRate * (1 + monthlyRate) ** months) /
      ((1 + monthlyRate) ** months - 1);

  const totalPayment = emi * months;
  return {
    emi,
    totalPayment,
    totalInterest: totalPayment - principal,
  };
}

function App() {
  const [amount, setAmount] = useState('500000');
  const [rate, setRate] = useState('10');
  const [tenure, setTenure] = useState('5');
  const [submitted, setSubmitted] = useState(true);

  const errors = useMemo(() => {
    const next = {};
    const p = Number(amount);
    const r = Number(rate);
    const t = Number(tenure);

    if (amount.trim() === '' || !Number.isFinite(p)) {
      next.amount = 'Enter a valid loan amount.';
    } else if (p <= 0) {
      next.amount = 'Loan amount must be greater than zero.';
    } else if (p > 1000000000) {
      next.amount = 'Loan amount cannot exceed ₹1,00,00,00,000.';
    }

    if (rate.trim() === '' || !Number.isFinite(r)) {
      next.rate = 'Enter a valid annual interest rate.';
    } else if (r < 0 || r > 100) {
      next.rate = 'Interest rate must be between 0% and 100%.';
    }

    if (tenure.trim() === '' || !Number.isFinite(t)) {
      next.tenure = 'Enter a valid tenure in years.';
    } else if (!Number.isInteger(t) || t < 1 || t > 30) {
      next.tenure = 'Tenure must be a whole number between 1 and 30 years.';
    }

    return next;
  }, [amount, rate, tenure]);

  const isValid = Object.keys(errors).length === 0;
  const result = useMemo(() => {
    if (!isValid) return null;
    return calculateLoan(Number(amount), Number(rate), Number(tenure));
  }, [amount, rate, tenure, isValid]);

  function handleCalculate(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  function handleReset() {
    setAmount('');
    setRate('');
    setTenure('');
    setSubmitted(true);
  }

  const showErrors = submitted && !isValid;

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Loan calculator home">
          <span className="brand-mark">₹</span>
          <span>Smart<span className="brand-light">Finance</span></span>
        </a>
        <span className="topbar-note">Simple borrowing, clearer decisions</span>
      </header>

      <section className="intro">
        <p className="eyebrow">PLAN WITH CONFIDENCE</p>
        <h1>Loan EMI Calculator</h1>
        <p className="intro-copy">
          Estimate your monthly instalment and understand the total cost of your loan.
        </p>
      </section>

      <section className="calculator-card" aria-label="Loan EMI calculator">
        <form className="input-panel" onSubmit={handleCalculate} noValidate>
          <div className="panel-heading">
            <div>
              <p className="eyebrow">YOUR LOAN DETAILS</p>
              <h2>Enter loan information</h2>
            </div>
            <span className="step-pill">01 / 02</span>
          </div>

          <div className="field">
            <label htmlFor="amount">Loan amount</label>
            <div className={`input-wrap ${showErrors && errors.amount ? 'has-error' : ''}`}>
              <span className="input-prefix">₹</span>
              <input
                id="amount"
                type="number"
                min="1"
                max="1000000000"
                step="1000"
                inputMode="decimal"
                placeholder="e.g. 500000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                aria-invalid={showErrors && Boolean(errors.amount)}
                aria-describedby={showErrors && errors.amount ? 'amount-error' : 'amount-help'}
              />
            </div>
            {showErrors && errors.amount
              ? <p className="error" id="amount-error">{errors.amount}</p>
              : <p className="helper" id="amount-help">Enter an amount in Indian rupees.</p>}
          </div>

          <div className="field">
            <label htmlFor="rate">Annual interest rate</label>
            <div className={`input-wrap ${showErrors && errors.rate ? 'has-error' : ''}`}>
              <input
                id="rate"
                type="number"
                min="0"
                max="100"
                step="0.01"
                inputMode="decimal"
                placeholder="e.g. 10"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
                aria-invalid={showErrors && Boolean(errors.rate)}
                aria-describedby={showErrors && errors.rate ? 'rate-error' : 'rate-help'}
              />
              <span className="input-suffix">%</span>
            </div>
            {showErrors && errors.rate
              ? <p className="error" id="rate-error">{errors.rate}</p>
              : <p className="helper" id="rate-help">Enter a rate from 0% to 100% per year.</p>}
          </div>

          <div className="field">
            <label htmlFor="tenure">Loan tenure</label>
            <div className={`input-wrap ${showErrors && errors.tenure ? 'has-error' : ''}`}>
              <input
                id="tenure"
                type="number"
                min="1"
                max="30"
                step="1"
                inputMode="numeric"
                placeholder="e.g. 5"
                value={tenure}
                onChange={(e) => setTenure(e.target.value)}
                aria-invalid={showErrors && Boolean(errors.tenure)}
                aria-describedby={showErrors && errors.tenure ? 'tenure-error' : 'tenure-help'}
              />
              <span className="input-suffix">Years</span>
            </div>
            {showErrors && errors.tenure
              ? <p className="error" id="tenure-error">{errors.tenure}</p>
              : <p className="helper" id="tenure-help">Choose a whole number from 1 to 30 years.</p>}
          </div>

          <div className="form-actions">
            <button className="primary-button" type="submit">
              Calculate EMI <span aria-hidden="true">→</span>
            </button>
            <button className="reset-button" type="button" onClick={handleReset}>Reset</button>
          </div>
          <p className="privacy-note">Your calculations happen in this browser. No details are submitted.</p>
        </form>

        <aside className="result-panel" aria-live="polite">
          <div className="result-top">
            <p className="eyebrow light">YOUR ESTIMATE</p>
            <span className="result-icon" aria-hidden="true">↗</span>
          </div>
          {result ? (
            <>
              <p className="result-label">Your monthly EMI</p>
              <p className="emi-value">{currency.format(result.emi)}</p>
              <p className="result-caption">Estimated monthly payment</p>

              <div className="result-divider" />

              <div className="result-row">
                <span>Total interest</span>
                <strong>{currency.format(result.totalInterest)}</strong>
              </div>
              <div className="result-row">
                <span>Total payment</span>
                <strong>{currency.format(result.totalPayment)}</strong>
              </div>
              <div className="result-row">
                <span>Number of payments</span>
                <strong>{Number(tenure) * 12} months</strong>
              </div>

              <div className="breakdown">
                <div className="breakdown-labels">
                  <span>Principal</span>
                  <span>Interest</span>
                </div>
                <div className="breakdown-bar" role="img" aria-label={`Principal ${((Number(amount) / result.totalPayment) * 100).toFixed(1)} percent, interest ${((result.totalInterest / result.totalPayment) * 100).toFixed(1)} percent`}>
                  <span className="principal-bar" style={{ width: `${(Number(amount) / result.totalPayment) * 100}%` }} />
                  <span className="interest-bar" />
                </div>
              </div>
            </>
          ) : (
            <div className="empty-result">
              <span className="empty-icon">₹</span>
              <h3>Your estimate will appear here</h3>
              <p>Enter valid loan details to calculate your monthly EMI and total interest.</p>
            </div>
          )}
          <p className="disclaimer">
            This is an estimate for planning purposes. Actual loan terms, fees and repayment amounts may vary by lender.
          </p>
        </aside>
      </section>

      <footer className="footer">
        <span>Loan EMI Calculator</span>
        <span>Made for a clearer view of your finances</span>
      </footer>
    </main>
  );
}

export default App;
