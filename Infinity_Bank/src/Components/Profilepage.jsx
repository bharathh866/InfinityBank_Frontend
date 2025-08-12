import React, { useState } from 'react';
import { Container, Row, Col, Nav } from 'react-bootstrap';
import CreateAccountForm from './CreateAccountForm';
import MyAccountsList from './MyAccountsList';
import RequestAccountDeletion from './CloseAccountrequest';
function ProfilePage() {
  const [selectedSection, setSelectedSection] = useState('create');

  const renderContent = () => {
    switch (selectedSection) {
      case 'create':
        return <h3><CreateAccountForm/></h3>;
      case 'list':
        return <h3><MyAccountsList/></h3>;
      case 'close':
        return <h3><RequestAccountDeletion /></h3>;
      default:
        return <h3>Welcome to your dashboard</h3>;
    }
  };

  return (
    <Container fluid className="mt-4">
      <Row>
        {/* Sidebar */}
        <Col xs={12} md={3} className="bg-light p-3 mb-3 mb-md-0">
          <h4 className="text-center">Dashboard</h4>
          <Nav className="flex-column">
            <Nav.Link onClick={() => setSelectedSection('create')}>
              Create Account
            </Nav.Link>
            <Nav.Link onClick={() => setSelectedSection('list')}>
              List All Accounts
            </Nav.Link>
            <Nav.Link onClick={() => setSelectedSection('close')}>
              Request Account Closure
            </Nav.Link>
          </Nav>
        </Col>

        {/* Main Content */}
        <Col xs={12} md={9} className="p-3">
          {renderContent()}
        </Col>
      </Row>
    </Container>
  );
}

export default ProfilePage;
