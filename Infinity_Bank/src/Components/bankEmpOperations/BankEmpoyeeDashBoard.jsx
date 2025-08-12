import React, { useState } from 'react';
import { Container, Row, Col, Nav } from 'react-bootstrap';
import TransactionPage from './TransactionsPage';
import AccountApprovals from './Accountaprovals';
import EmployeeLoanApproval from './LoanApproval';
import ApproveAccountDeletions from './ApproveAccountDeletion';
function BankEmployeeDashboard() {
  const [selected, setSelected] = useState('approveCreate');

  const renderContent = () => {
    switch (selected) {
      case 'approveCreate': return <AccountApprovals  />;
      case 'approveDelete': return <ApproveAccountDeletions />;
      case 'allTransactions': return <TransactionPage/>;
    //   case 'accountTransactions': return <AccountTransactionDetails />;
      case 'inboundOutbound': return <EmployeeLoanApproval />;
      default: return <div>Select an option</div>;
    }
  };

  return (
    <Container fluid className="mt-4">
      <Row>
        <Col xs={12} md={3} className="bg-light p-3 mb-3 mb-md-0">
          <h5 className="text-center">Employee Dashboard</h5>
          <Nav className="flex-column">
            <Nav.Link onClick={() => setSelected('approveCreate')}>Approve Account Creation</Nav.Link>
            <Nav.Link onClick={() => setSelected('approveDelete')}>Approve Account Deletion</Nav.Link>
            <Nav.Link onClick={() => setSelected('allTransactions')}>View All Transactions</Nav.Link>
            <Nav.Link onClick={() => setSelected('accountTransactions')}>Account Transactions</Nav.Link>
            <Nav.Link onClick={() => setSelected('inboundOutbound')}>Loan Approval</Nav.Link>
          </Nav>
        </Col>
        <Col xs={12} md={9} className="p-3">
          {renderContent()}
        </Col>
      </Row>
    </Container>
  );
}

export default BankEmployeeDashboard;