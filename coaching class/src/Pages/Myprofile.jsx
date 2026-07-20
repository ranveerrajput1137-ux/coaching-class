import React from "react";
import {
  Container,Row,Col,Card,Button,Image,ListGroup
} from "react-bootstrap";
import {
  PersonFill, EnvelopeFill, TelephoneFill, CalendarDateFill, GeoAltFill, GenderMale ,PeopleFill, MortarboardFill, PersonBadgeFill,HouseFill,BookFill,AwardFill
} from "react-bootstrap-icons";
import "../assets/CSS/MyProfile.css"

const MyProfile = () => {
  return (
    <Container fluid className="py-4">

      <h2 className="profile-title">My Profile</h2>

      <Row>

        {/* Left Profile Card */}

        <Col lg={4} className="mb-4">
          <Card className="profile-card text-center h-100">

            <Card.Body>

              <Image
                src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                roundedCircle
                width={140}
                className="mb-3"
              />

              <h3 className="fw-bold" style={{color:"#2c2098"}}>Rohit Patil</h3>

              <Button  className="edit-btn" style={{backgroundColor:"#afacc2",color:"#2c2098",border:"none"}}>
                Class 9th (SSC)
              </Button>

              <p className="text-muted">
                Student ID : <strong>SC001</strong>
              </p>

              <Button className="edit-btn" style={{backgroundColor:"#2c2098", border:"none"}}>
                Edit Profile
              </Button>

            </Card.Body>

          </Card>
        </Col>

        {/* Personal Information */}

        <Col lg={8} className="mb-4">

          <Card className="profile-card">

            <Card.Body>

            <h4 className="section-title d-flex align-items-center mb-4">
              <div className="icon-box parent-heading-box me-3">
                <PersonBadgeFill className="personal-heading-icon" />
              </div>
              Personal Information
            </h4>

              <Row>

                <Col md={6}>
                  <ListGroup variant="flush">

                    <ListGroup.Item className="d-flex align-items-center">
                      <div className="icon-box">
                        <PersonFill className="icon"/>
                      </div>
                      <div>
                      <strong>Full Name :</strong> Rohit Patil
                      </div>
                    </ListGroup.Item>
                         {/*  */}
                    <ListGroup.Item className="d-flex align-items-center"> 
                         <div className="icon-box">
                          <EnvelopeFill className="icon"/>
                      </div>
                      <div>
                      <strong>Email :</strong> rohitpatil@gmail.com
                      </div>
                    </ListGroup.Item>
                            {/*  */}
                    <ListGroup.Item className="d-flex align-items-center">
                         <div className="icon-box">
                          <TelephoneFill className="icon" />
                          </div>
                          <div>
                       
                      <strong>Mobile :</strong> 9876543210
                      </div>
                    </ListGroup.Item>
                                     {/*  */}
                    <ListGroup.Item className="d-flex align-items-center">
                         <div className="icon-box">
                          <CalendarDateFill className="icon" />
                          </div>
                          <div>
                       
                      <strong>Date of Birth :</strong> 12/06/2011
                      </div>
                    </ListGroup.Item>
                                    {/*  */}
                    <ListGroup.Item className="d-flex align-items-center">
                         <div className="icon-box">
                          <GenderMale className="icon" />
                          </div>
                          <div>
                       
                      <strong>Gender :</strong> Male
                      </div>
                    </ListGroup.Item>
                                {/*  */}
                      <ListGroup.Item className="d-flex align-items-center">
                           <div className="icon-box">
                            <GeoAltFill className="icon" />
                            </div>
                            <div>
                       
                      <strong>Address :</strong> Nashik, Maharashtra
                      </div>
                    </ListGroup.Item>

                  </ListGroup>
                </Col>

              </Row>

            </Card.Body>

          </Card>

        </Col>

      </Row>

      {/* Bottom Cards */}

      <Row>

        {/* Parent Details */}

        <Col lg={6} className="mb-4">

          <Card className="profile-card h-100">

            <Card.Body>

           <h4 className="section-title d-flex align-items-center">
            <div className="icon-box parent-heading-box me-3">
              <PeopleFill className="parent-heading-icon" />
            </div>
            <span>Parent Details</span>
           </h4>

              <ListGroup variant="flush">

                <ListGroup.Item>
                  <strong>Father's Name :</strong> Mr. Santosh Patil
                </ListGroup.Item>

                <ListGroup.Item>
                  <strong>Mother's Name :</strong> Mrs. Sunita Patil
                </ListGroup.Item>

                <ListGroup.Item>
                  <strong>Contact :</strong> 9876501234
                </ListGroup.Item>

                    <ListGroup.Item>
                  <strong>Contact :</strong> 9876501234
                </ListGroup.Item>

              </ListGroup>

            </Card.Body>

          </Card>

        </Col>

        {/* Academic Details */}

        <Col lg={6} className="mb-4">

          <Card className="profile-card h-100">

            <Card.Body>

           <h4 className="section-title d-flex align-items-center">
            <div className="icon-box academic-heading-box me-3">
              <MortarboardFill className="academic-heading-icon" />
            </div>
            <span>Academic Details</span>
          </h4>

              <Row>

                <Col md={6}>

                  <ListGroup variant="flush">

                    <ListGroup.Item>
                      <strong>Course :</strong> SSC
                    </ListGroup.Item>

                    <ListGroup.Item>
                      <strong>Class :</strong> 9th
                    </ListGroup.Item>

                    <ListGroup.Item>
                      <strong>Batch :</strong> Morning Batch
                    </ListGroup.Item>

                    <ListGroup.Item>
                      <strong>Roll No :</strong> 23
                    </ListGroup.Item>

                  </ListGroup>

                </Col>

                <Col md={6}>

                  <ListGroup variant="flush">

                    <ListGroup.Item>
                      <strong>Admission :</strong> 01 Jun 2026
                    </ListGroup.Item>

                    <ListGroup.Item>
                      <strong>Academic Year :</strong> 2026-2027
                    </ListGroup.Item>

                    <ListGroup.Item>
                      <strong>Medium :</strong> English
                    </ListGroup.Item>

                    <ListGroup.Item>
                      <strong>Section :</strong> A
                    </ListGroup.Item>

                  </ListGroup>

                </Col>

              </Row>

            </Card.Body>

          </Card>

        </Col>

      </Row>

    </Container>
  );
};

export default MyProfile;