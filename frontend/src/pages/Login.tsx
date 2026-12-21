import {Button} from "../components/Button";
import { Card } from "../components/Card";
import { Input } from "../components/Input";


const Login = () => {
  return (
    <div>
  <Card 
        color="white" 
        padding="lg" 
        header={<span>Sign In to EduSys</span>}
        footer={<span style={{ fontSize: '0.85rem' }}>New here? Create an account</span>}
      >
        <div style={{ width: '300px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Input label="Email" placeholder="you@example.com" fullWidth />
          <Input label="Password" type="password" placeholder="••••••••" fullWidth />
          <Button variant="primary" fullWidth>Login</Button>
        </div>
      </Card>

      {/* 2. Colored 3D Cards (Auto-sized to text inside) */}
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        <Card color="green" hoverable>
          <strong>Success!</strong>
          <span>Your profile has been updated.</span>
        </Card>

        <Card color="red" hoverable>
          <strong>Warning!</strong>
          <span>3 assignments are overdue.</span>
        </Card>

        <Card color="yellow" hoverable>
          <strong>Notice</strong>
          <span>Maintenance tonight at 11 PM.</span>
        </Card>

        <Card color="dark" hoverable>
          <strong>Pro Plan</strong>
          <span>Active until Dec 2026</span>
        </Card>
      </div>

      {/* 3. 3D Top Navbar */}
      <Card as="nav" color="primary" shape="rounded" padding="sm" direction="row" fullWidth>
        <strong>EduSys</strong>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Button variant="ghost" size="sm">Home</Button>
          <Button variant="primary" size="sm">Profile</Button>
        </div>
      </Card>

    </div>

  )
}

export default Login
