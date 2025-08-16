import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Modal } from './ui/Modal';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { useAuth } from '../contexts/AuthContext';

const loginSchema = yup.object({
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
});

const registerSchema = yup.object({
  email: yup.string().email('Invalid email').required('Email is required'),
  username: yup.string().required('Username is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
  confirmPassword: yup.string()
    .oneOf([yup.ref('password')], 'Passwords must match')
    .required('Confirm password is required'),
  firstname: yup.string().required('First name is required'),
  lastname: yup.string().required('Last name is required'),
  phone: yup.string().required('Phone is required'),
  city: yup.string().required('City is required'),
  street: yup.string().required('Street is required'),
  number: yup.number().required('Street number is required'),
  zipcode: yup.string().required('Zipcode is required'),
});

export const AuthModal = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const { login, register, isLoading } = useAuth();

  const loginForm = useForm({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const registerForm = useForm({
    resolver: yupResolver(registerSchema),
    defaultValues: {
      email: '',
      username: '',
      password: '',
      confirmPassword: '',
      firstname: '',
      lastname: '',
      phone: '',
      city: '',
      street: '',
      number: 0,
      zipcode: '',
    },
  });

  const onLoginSubmit = async (data) => {
    try {
      await login(data.email, data.password);
      onClose();
      loginForm.reset();
    } catch (error) {
      loginForm.setError('root', { message: 'Invalid credentials' });
    }
  };

  const onRegisterSubmit = async (data) => {
    try {
      const userData = {
        email: data.email,
        username: data.username,
        password: data.password,
        name: {
          firstname: data.firstname,
          lastname: data.lastname,
        },
        address: {
          city: data.city,
          street: data.street,
          number: data.number,
          zipcode: data.zipcode,
          geolocation: {
            lat: '-37.3159',
            long: '81.1496',
          },
        },
        phone: data.phone,
      };
      await register(userData);
      onClose();
      registerForm.reset();
    } catch (error) {
      registerForm.setError('root', { message: 'Registration failed' });
    }
  };

  const handleClose = () => {
    onClose();
    loginForm.reset();
    registerForm.reset();
    setIsLogin(true);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={isLogin ? 'Sign In' : 'Sign Up'}
      className="max-w-lg"
    >
      <div className="space-y-4">
        <div className="flex space-x-2 mb-6">
          <Button
            variant={isLogin ? 'primary' : 'ghost'}
            onClick={() => setIsLogin(true)}
            className="flex-1"
          >
            Sign In
          </Button>
          <Button
            variant={!isLogin ? 'primary' : 'ghost'}
            onClick={() => setIsLogin(false)}
            className="flex-1"
          >
            Sign Up
          </Button>
        </div>

        {isLogin ? (
          <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-4">
            <Input
              label="Email"
              type="email"
              {...loginForm.register('email')}
              error={loginForm.formState.errors.email?.message}
            />
            <Input
              label="Password"
              type="password"
              {...loginForm.register('password')}
              error={loginForm.formState.errors.password?.message}
            />
            {loginForm.formState.errors.root && (
              <p className="text-red-600 text-sm">{loginForm.formState.errors.root.message}</p>
            )}
            <Button
              type="submit"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? 'Signing In...' : 'Sign In'}
            </Button>
          </form>
        ) : (
          <form onSubmit={registerForm.handleSubmit(onRegisterSubmit)} className="space-y-4 max-h-96 overflow-y-auto">
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="First Name"
                {...registerForm.register('firstname')}
                error={registerForm.formState.errors.firstname?.message}
              />
              <Input
                label="Last Name"
                {...registerForm.register('lastname')}
                error={registerForm.formState.errors.lastname?.message}
              />
            </div>
            <Input
              label="Email"
              type="email"
              {...registerForm.register('email')}
              error={registerForm.formState.errors.email?.message}
            />
            <Input
              label="Username"
              {...registerForm.register('username')}
              error={registerForm.formState.errors.username?.message}
            />
            <Input
              label="Phone"
              {...registerForm.register('phone')}
              error={registerForm.formState.errors.phone?.message}
            />
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Password"
                type="password"
                {...registerForm.register('password')}
                error={registerForm.formState.errors.password?.message}
              />
              <Input
                label="Confirm Password"
                type="password"
                {...registerForm.register('confirmPassword')}
                error={registerForm.formState.errors.confirmPassword?.message}
              />
            </div>
            <Input
              label="City"
              {...registerForm.register('city')}
              error={registerForm.formState.errors.city?.message}
            />
            <div className="grid grid-cols-3 gap-4">
              <Input
                label="Street"
                {...registerForm.register('street')}
                error={registerForm.formState.errors.street?.message}
              />
              <Input
                label="Number"
                type="number"
                {...registerForm.register('number')}
                error={registerForm.formState.errors.number?.message}
              />
              <Input
                label="Zipcode"
                {...registerForm.register('zipcode')}
                error={registerForm.formState.errors.zipcode?.message}
              />
            </div>
            {registerForm.formState.errors.root && (
              <p className="text-red-600 text-sm">{registerForm.formState.errors.root.message}</p>
            )}
            <Button
              type="submit"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? 'Creating Account...' : 'Sign Up'}
            </Button>
          </form>
        )}
      </div>
    </Modal>
  );
};