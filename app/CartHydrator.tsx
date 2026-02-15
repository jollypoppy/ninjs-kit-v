'use client';

import { useEffect } from 'react';
import { useAppDispatch } from '@/app/lib/hooks';
import { setState } from './lib/features/cart/cartSlice';

const CartHydrator = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const storedCart = localStorage.getItem('ninja-cart');

    if (storedCart) {
      dispatch(setState(JSON.parse(storedCart)));
    } else {
      dispatch(setState([]));
    }
  }, [dispatch]);

  return null;
};

export default CartHydrator;
