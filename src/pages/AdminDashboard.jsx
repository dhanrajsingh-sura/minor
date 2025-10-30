import React from 'react'
import { Container, Table, Button, ButtonGroup } from 'react-bootstrap'

export default function AdminDashboard() {
  const students = [
    { id: 'S001', name: 'Aisha Khan', email: 'aisha@example.com', class: '12', status: 'Completed' },
    { id: 'S002', name: 'Rohit Patel', email: 'rohit@example.com', class: '11', status: 'Pending' },
    { id: 'S003', name: 'Meera Sharma', email: 'meera@example.com', class: '10', status: 'In Progress' },
    { id: 'S004', name: 'Arjun Singh', email: 'arjun@example.com', class: '12', status: 'Not Started' },
  ]

  return (
    <Container fluid className="py-4">
      <h3>Manage Student Records</h3>

      <div className="table-responsive mt-3">
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>Student ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Class</th>
              <th>Test Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map(s => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.email}</td>
                <td>{s.class}</td>
                <td>{s.status}</td>
                <td>
                  <ButtonGroup size="sm">
                    <Button variant="outline-primary">View</Button>
                    <Button variant="outline-secondary">Edit</Button>
                    <Button variant="outline-danger">Delete</Button>
                  </ButtonGroup>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </Container>
  )
}
