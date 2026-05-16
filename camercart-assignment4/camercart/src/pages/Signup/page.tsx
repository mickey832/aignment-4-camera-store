import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Redirect old /signup route to /register
export default function Signup() {
  const navigate = useNavigate();
  useEffect(() => { navigate('/register', { replace: true }); }, [navigate]);
  return null;
}
