import React, { useContext } from 'react';
import { GlobalContext } from '../context/GlobalState';

export const IncomeExpenses = () => {
  const { transactions } = useContext(GlobalContext);

  const amounts = transactions.map(t => t.amount);

  const income = amounts
    .filter(item => item > 0)
    .reduce((acc, item) => acc + item, 0);

  const expense = amounts
    .filter(item => item < 0)
    .reduce((acc, item) => acc + item, 0) * -1;

  return (
    <div className="card inc-exp">
      <div>
        <h4>Income</h4>
        <p className="inc">${income}</p>
      </div>
      <div>
        <h4>Expense</h4>
        <p className="exp">${expense}</p>
      </div>
    </div>
  );
};