import React, { useState } from 'react'
import { Container, Row, Col, Form, Button, Image } from 'react-bootstrap'
import { Link } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    // basic client-side validation
    if (!email || !password) {
      alert('Please provide email and password')
      return
    }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      alert(`Signed in as ${email} (simulated)`)
    }, 800)
  }

  return (
    <Container fluid className="p-0">
      <Row className="g-0">
        {/* Left visual column */}
        <Col md={6} className="login-visual-col d-flex flex-column align-items-center justify-content-center text-white p-4">
          {/* Use public folder image: just copy your screenshot to public/images/login-illustration.png */}
          <Image src="src/pages/Screenshot 2025-10-30 002527.jpg" alt="illustration" className="illustration img-fluid" />
          <h2 className="mt-4">Find Your Future, Today.</h2>
        </Col>

        {/* Right form column */}
        <Col md={6} className="d-flex align-items-center justify-content-center bg-white p-4">
          <div style={{width: '100%', maxWidth: 420}}>
            <div className="mb-4">
              <div className="d-flex align-items-center" style={{gap:12}}>
                {/* Logo: place your logo in public/images/nextstep-logo.png */}
                <Image src="src/pages/Gemini_Generated_Image_z99nacz99nacz99n.png" alt="NextStep logo" className="nextstep-logo" />
                <h3 className="m-0">NextStep</h3>
              </div>
              <div className="text-muted">Helping students take the right step ahead</div>
            </div>

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="formEmail">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Enter email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formPassword">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                />
              </Form.Group>

              <div className="d-flex gap-2 mb-3">
                <Button variant="primary" type="submit" disabled={loading} className="btn-signin">
                  {loading ? 'Signing in...' : 'Sign In'}
                </Button>

                <Button variant="outline-secondary" type="button">
                  {/* Google icon omitted: text used as fallback */}
                  G  Sign in with Google
                </Button>
              </div>
            </Form>

            <div className="mt-3">
              <Link to="/register" className="register-link">Don't have an account? Register Now.</Link>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  )
}
