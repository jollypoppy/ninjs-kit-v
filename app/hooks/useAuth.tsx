import { useState } from 'react';
import { DEV_API } from '../utils/utils';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';

type UserDetails = {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
  confirmPassword?: string;
};

const useAuth = () => {
  const router = useRouter();

  const [userDetails, setUserDetails] = useState<UserDetails>({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    confirmPassword: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (event: any) => {
    const { name, value } = event.target;

    setUserDetails((prevDetails) => {
      return {
        ...prevDetails,
        [name]: value,
      };
    });
  };

  /* SIGN IN FUNCTIONALITY */
  const login = async () => {
    try {
      const { email, password } = userDetails;
      setIsLoading(true);

      const response = await axios.post(`${DEV_API}/auth/user-login`, {
        email,
        password,
      });

      localStorage.setItem('ninja-token', response.data.data.token);
      localStorage.setItem('ninja-user', response.data.data.userId);

      setIsLoading(false);
      router.replace('/');
    } catch (error: any) {
      console.log(error.response);
      toast.error(error.response.data.message);
      setIsLoading(false);
    }
  };

  /* SIGNUP FUNCTIONALITY */
  const signup = async () => {
    const { email, firstName, lastName, password, confirmPassword } =
      userDetails;
    try {
      setIsLoading(true);

      if (password !== confirmPassword) {
        toast.error('The passwords provideded do not match');
        return;
      }

      const response = await axios.post(`${DEV_API}/auth/user-register`, {
        email,
        firstName,
        lastName,
        password,
      });

      localStorage.setItem('ninja-token', response.data.data.token);
      localStorage.setItem('ninja-user', response.data.data.userId);
      window.location.reload();
      setIsLoading(false);
      window.location.replace('/');
      router.push('/');
    } catch (error: any) {
      console.log(error);
      toast.error(error.response.data.message);
    }
  };

  /* -------------------- LOGOUT -------------------- */
  const logout = () => {
    localStorage.removeItem('ninja-token');
    localStorage.removeItem('ninja-user');
    localStorage.removeItem('ninja-cart');

    toast.success('You have successfully logged out!');
    router.replace('/');
  };

  return {
    login,
    signup,
    logout,
    handleChange,
    isLoading,
    userDetails,
  };
};

export default useAuth;
