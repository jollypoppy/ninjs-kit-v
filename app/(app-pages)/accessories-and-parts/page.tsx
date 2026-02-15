'use client';
import { useEffect } from 'react';

//IMPORTING HELPER COMPONENTS
import ProductCard from '@/app/components/ProductCard';
import CombinedHeader from '@/app/components/CombinedHeader';

//IMPORTING HOOKS
import useProducts from '@/app/hooks/useProducts';

//IMPORTING TYPES AND INTERFACES
import IProduct from '@/app/interfaces/IProduct';

const AccessoriesAndParts = () => {
  const { getProductCategory, isLoading, products } = useProducts();


  useEffect(() => {
    getProductCategory('accessories-and-parts');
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

export default AccessoriesAndParts;
