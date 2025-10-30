import React from 'react'
import { Container, Row, Col, Card, ListGroup } from 'react-bootstrap'
import { Radar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend)

const data = {
  labels: ['Python', 'SQL', 'Statistics', 'Machine Learning', 'Communication'],
  datasets: [
    {
      label: 'My Skills',
      data: [8, 6, 9, 5, 7],
      backgroundColor: 'rgba(20, 184, 166, 0.2)',
      borderColor: 'rgb(20, 184, 166)',
      borderWidth: 1,
    },
    {
      label: 'Required for Data Scientist',
      data: [9, 8, 8, 7, 9],
      backgroundColor: 'rgba(107, 114, 128, 0.2)',
      borderColor: 'rgb(107, 114, 128)',
      borderWidth: 1,
    },
  ],
}

const options = {
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    r: {
      suggestedMin: 0,
      suggestedMax: 10,
      ticks: { stepSize: 1 },
    },
  },
}

export default function SkillGap() {
  return (
    <Container className="py-4">
      <Row>
        <Col md={6}>
          <Card>
            <Card.Body style={{ height: 420 }}>
              <h5>Skill Gap Radar</h5>
              <div style={{ height: '360px' }}>
                <Radar data={data} options={options} />
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card>
            <Card.Header>Suggested Learning Resources</Card.Header>
            <ListGroup variant="flush">
              <ListGroup.Item>Intro to Python - (Placeholder)</ListGroup.Item>
              <ListGroup.Item>SQL for Data Analysis - (Placeholder)</ListGroup.Item>
              <ListGroup.Item>Statistics Fundamentals - (Placeholder)</ListGroup.Item>
              <ListGroup.Item>Machine Learning Basics - (Placeholder)</ListGroup.Item>
              <ListGroup.Item>Communication & Presentation - (Placeholder)</ListGroup.Item>
            </ListGroup>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}
