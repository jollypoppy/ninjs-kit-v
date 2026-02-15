'use client';

// HOOKS & DEPS
import { useState, useEffect } from 'react';
import { useAppContext } from '@/app/context/AppContext';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import useProfile from '../hooks/useProfile';
import useAuth from '../hooks/useAuth';

// COMPONENTS
import CombinedHeader from './CombinedHeader';

interface IUser {
  _id: string;
  email: string;
  firstName: string;
  lastName: string;
}

export default function ProfileClient() {
  const DEV_API = process.env.NEXT_PUBLIC_API_URL;
  const { token, user } = useAppContext();
  const router = useRouter();

  const [mounted, setMounted] = useState(false);

  const { getUser, isLoading, userDetails } = useProfile();
  const { logout } = useAuth();

  /* -------------------- MOUNT GUARD -------------------- */
  useEffect(() => {
    setMounted(true);
  }, []);

  /* -------------------- AUTH GUARD -------------------- */
  useEffect(() => {
    if (mounted && !token) {
      router.replace('/login');
    }
  }, [mounted, token, router]);

  /* -------------------- FETCH USER -------------------- */
  useEffect(() => {
    if (!mounted || !user) return;

    getUser();
  }, [mounted, user, DEV_API]);

  /* -------------------- HYDRATION BLOCK -------------------- */
  if (!mounted) return null;

  /* -------------------- LOADING -------------------- */
  if (isLoading) {
    return (
      <section className="flex justify-center mt-70">
        <span className="loading loading-ring loading-xl w-25 block" />
      </section>
    );
  }

  /* -------------------- UI -------------------- */
  return (
    <>
      <CombinedHeader />

      <section className="mt-20 flex flex-col gap-3 p-5 md:p-10 lg:p-15 xl:p-20">
        <h1 className="text-center text-2xl text-gray-700 font-semibold">
          Profile details
        </h1>

        <p className="text-xl text-gray-700 font-semibold">
          First name: {userDetails?.firstName}
        </p>
        <p className="text-xl text-gray-700 font-semibold">
          Last name: {userDetails?.lastName}
        </p>
        <p className="text-xl text-gray-700 font-semibold">
          Email: {userDetails?.email}
        </p>

        <button
          onClick={logout}
          className="py-2 px-4 bg-black text-white rounded-lg text-lg font-semibold w-[60%] mx-auto mt-20 hover:scale-105 transition-all"
        >
          Logout
        </button>
      </section>
    </>
  );
}
