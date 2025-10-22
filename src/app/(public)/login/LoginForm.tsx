
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { LoginBox, Title, Input, Button } from './styles'

export default function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const router = useRouter()

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
      router.push('/dashboard')
    
  }

  return (
    <LoginBox onSubmit={handleLogin}>
      <Title>UserDeck</Title>
      <Input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <Input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <Button type="submit">Login</Button>
    </LoginBox>
  )
}
