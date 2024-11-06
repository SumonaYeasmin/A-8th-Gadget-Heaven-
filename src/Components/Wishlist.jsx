

const Wishlist = ({product}) => {
    console.log(product)
    const{product_image, product_title, price,description} = product;
    return (
        <div className='p-2'>
        <div className='container mx-auto mt-10 border-2 md:flex lg:gap-10 shadow-lg place-items-center'>
            <div className='pt-4 md:p-4'>
            <img className=' w-[200px] h-[150px] md:w-[400px] md:h-[250px] border p-2 rounded-lg shadow-lg' src={product_image} alt="" />
            
            </div>
            <div className='text-center md:text-start p-3 md:p-4'>
                <h2 className=' text-lg md:text-2xl font-bold'>{product_title}</h2>
                <p className='my-2 text-[#09080F99] md:text-lg font-medium'>{description}</p>
                <p className='font-medium text-lg'>Price: $ {price}</p>
                <button className="mt-2 px-3 md:px-4 py-2 bg-purple-700 text-white md:text-lg rounded-full">Add to Card</button>
            </div>
        </div>

        </div>
    );
};

export default Wishlist;