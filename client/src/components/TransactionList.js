import React, { useContext, useEffect } from 'react';
import { GlobalContext } from '../context/GlobalState';
import { Transaction } from './Transaction';

export const TransactionList = () => {
  const { transactions, getTransactions } = useContext(GlobalContext);

  useEffect(() => {
    getTransactions();
  }, []);

  return (
    <div className="card">
      <h3>Transactions</h3>

      <ul className="list">
        {transactions.map(t => (
          <Transaction key={t._id} transaction={t} />
        ))}
      </ul>
    </div>
  );
};