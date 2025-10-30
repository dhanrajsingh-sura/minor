import React from 'react'
import { Container, Row, Col, Card, Button, ProgressBar } from 'react-bootstrap'
import { LinkContainer } from 'react-router-bootstrap'

export default function StudentDashboard() {
  const studentName = 'Student'

  return (
    <Container className="py-4 dashboard-root">
      <header className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h4 className="dashboard-title">Learning Dashboard</h4>
          <div className="text-muted">Track your progress and discover new opportunities</div>
        </div>
        <div className="dashboard-meta">{/* placeholder for search / avatar */}</div>
      </header>

      <Row className="g-4">
        <Col md={6}>
          <Card className="dashboard-card">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div>
                  <h5 className="mb-1">Portfolio</h5>
                  <div className="text-muted">Projects completed</div>
                </div>
                <div className="display-number">12</div>
              </div>

              <div className="mb-3">
                <ProgressBar now={75} variant="success" />
                <div className="text-muted small mt-1">Progress • 75%</div>
              </div>

              <div>
                <LinkContainer to="/portfolio">
                  <Button variant="success">View Portfolio</Button>
                </LinkContainer>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="dashboard-card">
            <Card.Body>
              <h5 className="mb-3">Career Paths</h5>
              <div className="mb-3">
                <div className="d-flex justify-content-between"><div>UX Designer</div><div>95%</div></div>
                <ProgressBar now={95} variant="info" />
              </div>
              <div className="mb-3">
                <div className="d-flex justify-content-between"><div>Product Manager</div><div>88%</div></div>
                <ProgressBar now={88} variant="info" />
              </div>
              <LinkContainer to="/roadmap">
                <Button variant="warning">Explore Careers</Button>
              </LinkContainer>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="dashboard-card">
            <Card.Body>
              <h5 className="mb-3">Aptitude Test</h5>
              <div className="text-center mb-3">
                <div className="big-score">84%</div>
                <div className="text-muted">Overall Score</div>
              </div>
              <div className="mb-2">Logical <span className="float-end">92%</span>
                <ProgressBar now={92} variant="success" />
              </div>
              <div className="mb-2">Creative <span className="float-end">76%</span>
                <ProgressBar now={76} variant="warning" />
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="dashboard-card">
            <Card.Body>
              <h5 className="mb-3">Skill Gaps</h5>
              <div className="mb-2">JavaScript <span className="float-end">40%</span>
                <ProgressBar now={40} variant="warning" />
              </div>
              <div className="mb-2">Data Analysis <span className="float-end">25%</span>
                <ProgressBar now={25} variant="warning" />
              </div>
              <div className="mb-3">UI/UX Design <span className="float-end">60%</span>
                <ProgressBar now={60} variant="success" />
              </div>
              <LinkContainer to="/skill-gap">
                <Button variant="success">Start Learning</Button>
              </LinkContainer>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}
