'use client';

// UI COMPONENTS
import DesktopHeader from '@/app/components/DesktopHeader';
import MobileHeader from '@/app/components/MobileHeader';
import Sidebar from '@/app/components/Sidebar';
import Image from 'next/image';

// ASSETS
import bin from '@/public/bin.png';

// STATE
import { useAppSelector, useAppDispatch } from '@/app/lib/hooks';
import { removeFromCart } from '@/app/lib/features/cart/cartSlice';

// DEPS
import axios from 'axios';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/app/context/AppContext';
import { toast } from 'react-toastify';

// TYPES
import IProduct from '@/app/interfaces/IProduct';

export default function CartClient() {
  const DEV_API = process.env.NEXT_PUBLIC_API_URL;

  const [pageWidth, setPageWidth] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [cartDetails, setCartDetails] = useState<IProduct[]>([]);

  const cart = useAppSelector((state) => state.cartReducer);
  const dispatch = useAppDispatch();

  const { user, token } = useAppContext();
  const router = useRouter();

  /* ------------------- WINDOW SIZE ------------------- */
  useEffect(() => {
    setPageWidth(window.innerWidth);

    const handleResize = () => setPageWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  /* ------------------- AUTH GUARD ------------------- */
  useEffect(() => {
    if (!user || !token) {
      router.replace('/profile');
    }
  }, [user, token, router]);

  /* ------------------- FETCH CART PRODUCTS ------------------- */
  useEffect(() => {
    if (!cart.length) {
      setCartDetails([]);
      return;
    }

    const getCartProducts = async () => {
      try {
        setIsLoading(true);

        const res = await axios.get(
          `${DEV_API}/product/get-particular-products`,
          {
            params: {
              productIds: cart.join(','),
            },
          },
        );

        setCartDetails(res.data.data);
      } catch (error) {
        console.error(error);
        toast.error('Failed to load cart products');
      } finally {
        setIsLoading(false);
      }
    };

    getCartProducts();
  }, [cart, DEV_API]);

  /* ------------------- HANDLERS ------------------- */
  const removeItem = (productId?: string) => {
    dispatch(removeFromCart(productId));
    setCartDetails((prev) => prev.filter((item) => item._id !== productId));
  };

  const proceedToCheckout = () => {
    router.push('/payment-options');
  };

  /* ------------------- EMPTY CART ------------------- */
  if (!cart.length) {
    return (
      <>
        {pageWidth < 760 ? (
          <MobileHeader setIsSidebarOpen={setIsSidebarOpen} />
        ) : (
          <DesktopHeader />
        )}

        <Sidebar
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
        />

        <section className="mt-50 text-center text-2xl font-semibold text-gray-700 p-3">
          <h2>You do not have any items in your cart</h2>
        </section>
      </>
    );
  }

  /* ------------------- MAIN UI ------------------- */
  return (
    <>
      {pageWidth < 760 ? (
        <MobileHeader setIsSidebarOpen={setIsSidebarOpen} />
      ) : (
        <DesktopHeader />
      )}

      <Sidebar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />

      {isLoading ? (
        <section className="flex justify-center mt-70">
          <span className="loading loading-ring loading-xl w-25 block" />
        </section>
      ) : (
        <section className="mt-25 px-5 md:mt-40 md:px-10 lg:px-15 xl:px-20">
          <div className="flex flex-col gap-5">
            {cartDetails.map((item) => (
              <div
                key={item._id}
                className="flex items-center border border-gray-300 rounded-lg p-3 justify-between"
              >
                <div className="flex items-center gap-3 w-[80%]">
                  <span className="block w-24 h-24 relative border rounded-lg">
                    <Image
                      src={item.picture || '/placeholder.png'}
                      alt={item.title}
                      fill
                    />
                  </span>

                  <span className="text-sm font-semibold w-[80%]">
                    <h2 className="text-gray-700">{item.title}</h2>
                    <p className="text-gray-500">${item.price}</p>
                  </span>
                </div>

                <button
                  onClick={() => removeItem(item._id)}
                  className="w-10 h-10 border p-2 rounded-lg hover:bg-gray-200"
                >
                  <Image src={bin} alt="Remove" />
                </button>
              </div>
            ))}

            <div className="flex justify-center gap-3">
              <button
                onClick={proceedToCheckout}
                className="bg-green-400 py-2 px-5 rounded-lg text-white font-semibold"
              >
                Proceed to checkout
              </button>

              <button
                onClick={() => router.push('/purchases-list')}
                className="bg-blue-400 py-2 px-5 rounded-lg text-white font-semibold"
              >
                Purchases
              </button>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
