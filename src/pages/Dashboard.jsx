import Heading from "../Components/Heading";
import { useLoaderData, useParams } from "react-router-dom";
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
// import 'react-tabs/style/react-tabs.css';
import Cartlist from "../Components/Cartlist";
import Wishlist from "../Components/Wishlist";
import { useEffect, useState } from "react";
import { getStoredCardList, getStoredWishList } from "../Components/Utility";


const Dashboard = () => {

    const [cartProducts, setCartProducts] = useState([]);
    const [wishlistProducts, setWishlistProducts] = useState([]);
    const [totalPrice, setTotalPrice] = useState(0);

    useEffect(() => {
        const storedCart = getStoredCardList();
        setCartProducts(storedCart)
        // console.log(storedCart);

        const storedWishlist = getStoredWishList();
        // console.log(storedWishlist)
        setWishlistProducts(storedWishlist);

        // Calculate Total Price
        const totalPrice = storedCart.reduce((sum, product) => sum + product.price, 0);
        setTotalPrice(totalPrice);
    }, [])
    // console.log(cartProducts)

    const handleSortByPrice = () => {
        // console.log('sort');
        // console.log(cartProducts)
        const sortByPrice = [...cartProducts].sort((a, b) => b.price - a.price);
        setCartProducts(sortByPrice);
    }

    return (

        <div className="">

            <div className="bg-purple-600 pt-10 pb-20 p-1 md:px-10">
                <Heading title='Dashboard' subtitle="Explore the latest gadgets that will take your experience to the next level. From smart devices to the coolest accessories, we have it all!"></Heading>
            </div>
            <Tabs>
                <TabList className='flex justify-center -mt-16 gap-3 md:gap-4'>
                    <Tab selectedClassName="bg-white !text-purple-500 font-bold text-lg outline-none" className='rounded-full px-7 md:px-9 py-2 border border-white hover:bg-white hover:text-black text-white transition duration-200 '>Cart</Tab>
                    <Tab selectedClassName="bg-white !text-purple-500 font-bold text-lg  outline-none" className='rounded-full px-7 md:px-9 py-2 border border-white hover:bg-white hover:text-black text-white transition duration-200 '>WishList</Tab>
                </TabList>

                <TabPanel>
                    <div>
                        <div className='flex justify-between items-center pt-10 container mx-auto'>

                            <h3 className='md:text-xl font-bold'>Cart</h3>
                            <div className='flex justify-center items-center gap-2 md:gap-5'>
                                <p className='md:text-lg font-semibold'>Total Cost: {totalPrice}</p>
                                <button onClick={() => handleSortByPrice()} className='md:text-lg font-medium text-purple-500 px-4 py-2 rounded-full border border-purple-700'>Sort by price</button>
                                <button className='text-lg bg-purple-600 text-white font-medium px-4 py-2 border rounded-full'>Purchase</button>
                            </div>
                        </div>
                        {
                            cartProducts.map(product => <Cartlist key={product.product_id} product={product} />)
                        }
                    </div>

                </TabPanel>
                <TabPanel>
                    {
                        wishlistProducts.map(product => <Wishlist key={product.product_id} product={product} />)
                    }

                </TabPanel>
            </Tabs>

        </div>



    );
};

export default Dashboard;