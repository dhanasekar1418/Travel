import React, { useState } from 'react';
import '../Styles/signup.css';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../firebase.js';
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { toast } from 'react-toastify'; // ✅ import toast

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      toast.error('Please fill in all fields');
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // ✅ Set display name in Firebase
      await updateProfile(user, {
        displayName: name,
      });

      toast.success('Signup successful! 🎉');
      navigate('/login');
    } catch (error) {
      console.error(error.message);
      toast.error(`Signup failed: ${error.message}`);
    }
  };

  return (
    <div className="align">
      <div className="grid align__item">
        <div className="register">
          <h2>Signup</h2>
          <form onSubmit={submit} className="form">
            <div className="form__field">
              <input
                type="text"
                value={name}
                placeholder="Username"
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="form__field">
              <input
                type="email"
                value={email}
                placeholder="E-Mail"
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="form__field">
              <input
                type="password"
                value={password}
                placeholder="Password"
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div className="form__field">
              <input type="submit" value="Signup" />
            </div>
          </form>
          <p>
            Already have an account? <Link to="/login"><span>Login Now</span></Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
