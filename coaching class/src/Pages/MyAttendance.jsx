import React from "react";
import { Container,Row,Col,Card,Table,Badge,Button, Form,
} from "react-bootstrap";
import "../assets/CSS/MyProfile.css"

const attendanceData = [
  {
    date: "01 Aug 2026",
    day: "Monday",
    subject: "Mathematics",
    status: "Present",
  },
  {
    date: "02 Aug 2026",
    day: "Tuesday",
    subject: "Science",
    status: "Present",
  },
  {
    date: "03 Aug 2026",
    day: "Wednesday",
    subject: "English",
    status: "Absent",
  },
  {
    date: "04 Aug 2026",
    day: "Thursday",
    subject: "Computer",
    status: "Present",
  },
  {
    date: "05 Aug 2026",
    day: "Friday",
    subject: "Physics",
    status: "Present",
  },
];

function MyAttendance() {
  return (
    <Container fluid className="attendance-page p-4">

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold">My Attendance</h3>
          <p className="text-muted">
            Track your attendance records
          </p>
        </div>

        <Button variant="primary">
          <i className="bi bi-download me-2"></i>
          Download Report
        </Button>
      </div>

      <Row className="g-4 mb-4">

        <Col lg={3} md={6}>
          <Card className="summary-card border-0 shadow-sm">
            <Card.Body>
              <div className="icon-box bg-primary">
                <i className="bi bi-calendar-event"></i>
              </div>

              <h2>120</h2>
              <p>Total Classes</p>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={3} md={6}>
          <Card className="summary-card border-0 shadow-sm">
            <Card.Body>
              <div className="icon-box bg-success">
                <i className="bi bi-check-circle"></i>
              </div>

              <h2>108</h2>
              <p>Present</p>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={3} md={6}>
          <Card className="summary-card border-0 shadow-sm">
            <Card.Body>
              <div className="icon-box bg-danger">
                <i className="bi bi-x-circle"></i>
              </div>

              <h2>12</h2>
              <p>Absent</p>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={3} md={6}>
          <Card className="summary-card border-0 shadow-sm">
            <Card.Body>
              <div className="icon-box bg-warning">
                <i className="bi bi-bar-chart"></i>
              </div>

              <h2>90%</h2>
              <p>Attendance</p>
            </Card.Body>
          </Card>
        </Col>

      </Row>

      <Card className="border-0 shadow-sm mb-4">
        <Card.Body>

          <Row className="align-items-center">

            <Col md={4}>
              <h5 className="fw-bold mb-0">
                Attendance Details
              </h5>
            </Col>

            <Col md={3}>
              <Form.Select>
                <option>August 2026</option>
                <option>July 2026</option>
                <option>June 2026</option>
              </Form.Select>
            </Col>

          </Row>

          <hr />

          <Table responsive hover>

            <thead>
              <tr>
                <th>Date</th>
                <th>Day</th>
                <th>Subject</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {attendanceData.map((item, index) => (

                <tr key={index}>
                  <td>{item.date}</td>
                  <td>{item.day}</td>
                  <td>{item.subject}</td>

                  <td>

                    <Badge
                      bg={
                        item.status === "Present"
                          ? "success"
                          : "danger"
                      }
                    >
                      {item.status}
                    </Badge>

                  </td>

                </tr>

              ))}

            </tbody>

          </Table>

        </Card.Body>
      </Card>

    </Container>
  );
}

export default MyAttendance;