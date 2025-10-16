import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import InvoiceGenerator from './components/demounit';
import CreditGenerator from './components/credit';
import DebitGenerator from './components/debit';
import InvoiceList from './components/InvoiceList';
import Login from './components/login';
import CreditList from './components/creditList';
import DebitList from './components/debitList';


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
         <Route path="/" element={<Login />} />
        <Route path="/invoice" element={<InvoiceGenerator />} />  
         <Route path="/credit" element={<CreditGenerator />} />
         <Route path="/debit" element={<DebitGenerator />} />                 
        <Route path="/list" element={<InvoiceList />} /> 
        <Route path="/creditlist" element={<CreditList />} />
        <Route path="/debitlist" element={<DebitList />} />    
      </Routes>
    </BrowserRouter>
  );
};

export default App;