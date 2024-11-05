import React from 'react';

const Cartlist = ({product}) => {
    // console.log(product)
    const{product_image, product_title, price,description} = product;
    return (
        <div className='container mx-auto mt-20 border-2 flex gap-10 '>
            <div>
            <img className='w-[200px] h-[200px] shadow-lg p-3' src={product_image} alt="" />
            </div>
            <div className='place-content-center'>
                <h2 className=' text-lg md:text-2xl font-bold'>{product_title}</h2>
                <p className='my-2 text-[#09080F99] text-lg font-medium'>{description}</p>
                <p className='font-medium text-lg'>Price: $ {price}</p>
            </div>
        </div>
    );
};

export default Cartlist;