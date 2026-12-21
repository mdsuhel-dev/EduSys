import {Button} from "../components/Button";
import { Plus, Trash2, ArrowRight,Save } from "lucide-react";


const Login = () => {
  return (
   <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
  <Button variant="primary">Primary</Button>
  <Button variant="secondary">Secondary</Button>
  <Button variant="blue">Blue</Button>
  <Button variant="green">Green</Button>
  <Button variant="red">Red</Button>
  <Button variant="yellow">Yellow</Button>
</div>

  )
}

export default Login
