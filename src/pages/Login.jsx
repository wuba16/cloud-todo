import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      setError(''); setLoading(true);
      await login(email, password);
      navigate('/');
    } catch {
      setError('Wrong email or password. Please try again.');
    }
    setLoading(false);
  }

  return (
    <div style={{minHeight:'100vh',display:'flex',
      alignItems:'center',justifyContent:'center',padding:'1rem'}}>
      <div style={{background:'white',borderRadius:'12px',padding:'2.5rem',
        width:'100%',maxWidth:'400px',boxShadow:'0 4px 24px rgba(0,0,0,0.08)'}}>

        <h2 style={{marginBottom:'.25rem',fontSize:'24px'}}>Welcome back</h2>
        <p style={{color:'#888',fontSize:'14px',marginBottom:'1.5rem'}}>
          Log in to your tasks
        </p>

        {error && (
          <div style={{background:'#fff5f5',border:'1px solid #ffcccc',
            borderRadius:'6px',padding:'10px 14px',color:'#c0392b',
            fontSize:'13px',marginBottom:'1rem'}}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <label style={{fontSize:'13px',fontWeight:'500'}}>Email</label>
          <input type="email" value={email}
            onChange={e => setEmail(e.target.value)} required
            style={{display:'block',width:'100%',padding:'10px 12px',
            marginTop:'4px',marginBottom:'1rem',border:'1px solid #ddd',
            borderRadius:'6px',fontSize:'14px'}} />

          <label style={{fontSize:'13px',fontWeight:'500'}}>Password</label>
          <input type="password" value={password}
            onChange={e => setPassword(e.target.value)} required
            style={{display:'block',width:'100%',padding:'10px 12px',
            marginTop:'4px',marginBottom:'1.5rem',border:'1px solid #ddd',
            borderRadius:'6px',fontSize:'14px'}} />

          <button type="submit" disabled={loading}
            style={{width:'100%',padding:'11px',background:'#2196F3',
            color:'white',border:'none',borderRadius:'6px',
            fontSize:'15px',cursor:'pointer',fontWeight:'500'}}>
            {loading ? 'Logging in...' : 'Log In'}
          </button>
        </form>

        <p style={{textAlign:'center',marginTop:'1.25rem',fontSize:'14px',color:'#666'}}>
          No account?&nbsp;
          <Link to="/signup" style={{color:'#2196F3',fontWeight:'500'}}>
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}
export default Login;