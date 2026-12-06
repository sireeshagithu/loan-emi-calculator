# Loan EMI Calculator

A responsive React application that estimates monthly loan EMI, total interest, and total repayment using the standard reducing-balance EMI formula.

## Features

- Inputs for loan amount, annual interest rate, and loan tenure.
- Input validation with clear error messages.
- Handles a 0% interest rate.
- Displays monthly EMI, total interest, total payment, and number of instalments.
- Principal-versus-interest visual breakdown.
- Reset action and responsive layout.
- Calculations run locally in the browser. No backend or customer data collection.

## Tech stack

- React
- JavaScript
- Vite
- CSS

## Run locally

You need Node.js (LTS) and npm installed.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

To create a production build:

```bash
npm run build
npm run preview
```

## Calculation

Let:

- `P` = principal loan amount
- `r` = monthly interest rate = annual rate / 12 / 100
- `n` = number of monthly instalments = tenure in years × 12

For a non-zero interest rate:

`EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)`

For a 0% interest rate:

`EMI = P / n`

`Total payment = EMI × n`

`Total interest = Total payment - P`

## Validation rules

- Loan amount must be greater than ₹0 and no more than ₹1,00,00,00,000.
- Annual interest rate must be between 0% and 100%, inclusive.
- Tenure must be a whole number between 1 and 30 years.

## Manual test ideas

1. Enter valid values and verify EMI and totals.
2. Enter 0% interest and verify EMI equals principal divided by number of months.
3. Leave each field empty and verify the validation message.
4. Enter negative loan amount or interest rate and verify validation.
5. Enter tenure as 0, a decimal, or more than 30 and verify validation.
6. Enter alphabetic characters and verify the form does not calculate invalid values.
7. Change an input and verify the displayed estimate updates.
8. Select Reset and verify all fields clear and the result panel returns to its empty state.

## Assumptions

- Interest is entered as an annual percentage and converted to a monthly rate.
- Tenure is entered in whole years.
- Results are estimates and do not include lender-specific fees, taxes, insurance, or other charges.
- Displayed currency is Indian Rupees (INR).

## Note

This is an independent sample project created for demonstration and learning purposes. It is not an official Credit Samadhaan product.
