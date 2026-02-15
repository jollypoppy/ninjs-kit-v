'use client';

//IMPORTING HELPER COMPONENTS
import ProductCard from '@/app/components/ProductCard';
import IProduct from '@/app/interfaces/IProduct';
import CombinedHeader from '@/app/components/CombinedHeader';

//IMPORTING HOOKS AND DEPS
import useProducts from '@/app/hooks/useProducts';
import { useEffect } from 'react';

const BlendersAndJuicers = () => {
  const { getProductCategory, products, isLoading } = useProducts();

  useEffect(() => {
    getProductCategory('blenders-and-juicers');
  }, []);

  return (
    <>
      <CombinedHeader />

      {isLoading ? (
        <section className="flex justify-center mt-30">
          <span className="loading loading-ring loading-xl w-25 text-gray-500 block"></span>
        </section>
      ) : (
        <section>
          <div className="flex flex-wrap items-center gap-4 p-5 mt-15 md:mt-30 md:p-10 lg:p-15 xl:p-20 justify-center md:justify-between">
            {products?.map((item: IProduct, i: number) => {
              return (
                <ProductCard
                  key={i}
                  title={item.title}
                  price={item.price}
                  picture={item.picture}
                  productId={item._id}
                />
              );
            })}
          </div>
        </section>
      )}
    </>
  );
};

export default BlendersAndJuicers;
