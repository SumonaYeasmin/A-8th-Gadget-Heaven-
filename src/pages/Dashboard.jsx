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
    
    useEffect(() => {
        const storedCart = getStoredCardList();
        setCartProducts(storedCart)
        // console.log(storedCart);

        const storedWishlist = getStoredWishList();
        // console.log(storedWishlist)
        setWishlistProducts(storedWishlist)
    }, [])
    // console.log(cartProducts)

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
                    {
                        cartProducts.map(product=> <Cartlist key={product.product_id}  product={product}/>)
                    }
                    
                </TabPanel>
                <TabPanel>
                    {
                       wishlistProducts.map(product=> <Wishlist key={product.product_id} product = {product}/>) 
                    }
                    
                </TabPanel>
            </Tabs>

        </div>



    );
};

export default Dashboard;