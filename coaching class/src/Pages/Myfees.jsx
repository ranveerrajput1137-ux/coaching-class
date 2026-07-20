import React from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Form,
  Table,
  InputGroup,
  Badge
} from "react-bootstrap";

import {
  Wallet2,
  CheckCircleFill,
  ExclamationCircleFill,
  CalendarEventFill,
  Search,
  EyeFill,
  Download
} from "react-bootstrap-icons";

import "../assets/CSS/MyFees.css";

const MyFees = () => {
  return (
    <Container fluid className="py-4">
       <h2 className="fees-title" style={{color:"#052c65"}} >
          My Fees
        </h2>
        <Row className="mb-4">

  {/* Total Fees */}
  <Col lg={3} md={6} className="mb-3">
    <Card className="fees-card">
      <Card.Body className="d-flex align-items-center">
        <div className="fees-icon-box total-box me-3">
          <Wallet2 className="fees-icon total-icon" />
        </div>

        <div>
          <h6 className="mb-1 fw-bold" style={{color:"#052c65"}}>Total Fees</h6>
          <h3 className="amount total-text" style={{color:"#2444a2"}}>₹50,000</h3>
          <small className="text-muted" style={{fontWeight:"600"}}>Total Amount</small>
        </div>
      </Card.Body>
    </Card>
  </Col>

  {/* Paid Fees */}
  <Col lg={3} md={6} className="mb-3">
    <Card className="fees-card">
      <Card.Body className="d-flex align-items-center">
        <div className="fees-icon-box paid-box me-3">
          <CheckCircleFill className="fees-icon paid-icon" />
        </div>

        <div>
          <h6 className="mb-1 fw-bold" style={{color:"#052c65"}}>Paid Fees</h6>
          <h3 className="amount paid-text" style={{color:"#22C55E"}}>₹45,000</h3>
          <small className="text-muted" style={{fontWeight:"600"}}>Total Paid Amount</small>
        </div>
      </Card.Body>
    </Card>
  </Col>

  {/* Pending Fees */}
  <Col lg={3} md={6} className="mb-3">
    <Card className="fees-card">
      <Card.Body className="d-flex align-items-center">
        <div className="fees-icon-box pending-box me-3">
          <ExclamationCircleFill className="fees-icon pending-icon" />
        </div>

        <div>
          <h6 className="mb-1 fw-bold" style={{color:"#052c65"}}>Pending Fees</h6>
          <h3 className="amount pending-text" style={{color:"#F59E0B"}}>₹5,000</h3>
          <small className="text-muted" style={{fontWeight:"600"}}>Remaining Amount</small>
        </div>
      </Card.Body>
    </Card>
  </Col>

  {/* Due Date */}
  <Col lg={3} md={6} className="mb-3">
    <Card className="fees-card">
      <Card.Body className="d-flex align-items-center">
        <div className="fees-icon-box due-box me-3">
          <CalendarEventFill className="fees-icon due-icon" />
        </div>

        <div>
          <h6 className="mb-1 fw-bold" style={{color:"#052c65"}}>Due Date</h6>
          <h3 className="amount due-text" style={{color:"#E11D48"}}>30 Aug 2026</h3>
          <small className="text-muted" style={{fontWeight:"600"}}>Next Due Date</small>
        </div>
      </Card.Body>
    </Card>
  </Col>

</Row>

<Row>

  {/* Payment History */}
  <Col lg={12} className="mb-4">

    <Card className="fees-card">

      <Card.Body>

        <div className="d-flex justify-content-between align-items-center mb-4 lg-4">

          <h4 className="fw-bold mb-0"style={{color:"#052c65"}} >Payment History</h4>
           
          {/* <Button className="payment-btn ">
            + Make Payment
          </Button> */}

          <Button style={{marginLeft: '870px'}}>
            + Make Payment
          </Button>

        </div>

      </Card.Body>

    </Card>

  </Col>

</Row>
<Row className="mb-4">

  <Col md={4}>
    <InputGroup>
      <InputGroup.Text>
        <Search />
      </InputGroup.Text>

      <Form.Control
        type="text"
        placeholder="Search by Receipt No..."
      />
    </InputGroup>
  </Col>

  <Col md={3}>
    <Form.Select>
      <option>All Status</option>
      <option>Paid</option>
      <option>Pending</option>
      <option>Overdue</option>
    </Form.Select>
  </Col>

  <Col md={3}>
    <Form.Select>
      <option>All Status</option>
      <option>2025-2026</option>
      <option>2024-2025</option>
      <option>2023-2024</option>
    </Form.Select>
  </Col>

</Row>
<Table hover responsive className="align-middle">

  <thead>

    <tr>
      <th>Fee ID</th>
      <th>Date</th>
      <th>Amount</th>
      <th>Status</th>
      <th>Action</th>
    </tr>

  </thead>

  <tbody>

    <tr>

      <td>#F001</td>

      <td>10 Jul 2025</td>

      <td>₹5,000</td>

      <td>
        <Badge bg="success">
          Paid
        </Badge>
      </td>

      <td>

        <Button
          variant="outline-primary"
          size="sm"
          className="me-2"
        >
          <EyeFill />
        </Button>

        <Button
          variant="outline-success"
          size="sm"
        >
          <Download />
        </Button>

      </td>

    </tr>

    
    <tr>

      <td>#F001</td>

      <td>10 Jul 2025</td>

      <td>₹5,000</td>

      <td>
        <Badge bg="success">
          Paid
        </Badge>
      </td>

      <td>

        <Button
          variant="outline-primary"
          size="sm"
          className="me-2"
        >
          <EyeFill />
        </Button>

        <Button
          variant="outline-success"
          size="sm"
        >
          <Download />
        </Button>

      </td>

    </tr>

    
    <tr>

      <td>#F001</td>

      <td>10 Jul 2025</td>

      <td>₹5,000</td>

      <td>
        <Badge bg="success">
          Paid
        </Badge>
      </td>

      <td>

        <Button
          variant="outline-primary"
          size="sm"
          className="me-2"
        >
          <EyeFill />
        </Button>

        <Button
          variant="outline-success"
          size="sm"
        >
          <Download />
        </Button>

      </td>

    </tr>

    
    <tr>

      <td>#F001</td>

      <td>10 Jul 2025</td>

      <td>₹5,000</td>

      <td>
        <Badge bg="success">
          Paid
        </Badge>
      </td>

      <td>

        <Button
          variant="outline-primary"
          size="sm"
          className="me-2"
        >
          <EyeFill />
        </Button>

        <Button
          variant="outline-success"
          size="sm"
        >
          <Download />
        </Button>

      </td>

    </tr>

    
    <tr>

      <td>#F001</td>

      <td>10 Jul 2025</td>

      <td>₹5,000</td>

      <td>
        <Badge bg="success">
          Paid
        </Badge>
      </td>

      <td>

        <Button
          variant="outline-primary"
          size="sm"
          className="me-2"
        >
          <EyeFill />
        </Button>

        <Button
          variant="outline-success"
          size="sm"
        >
          <Download />
        </Button>

      </td>

    </tr>

    <tr>

      <td>#F002</td>

      <td>20 Aug 2025</td>

      <td>₹7,000</td>

      <td>
        <Badge bg="warning" text="dark">
          Pending
        </Badge>
      </td>

      <td>

        <Button
          variant="outline-primary"
          size="sm"
          className="me-2"
        >
          <EyeFill />
        </Button>

        <Button
          variant="outline-success"
          size="sm"
        >
          <Download />
        </Button>

      </td>

    </tr>

  </tbody>

</Table>
    </Container>
  );
};

export default MyFees;