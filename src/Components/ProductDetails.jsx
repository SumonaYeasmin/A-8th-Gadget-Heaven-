import { useEffect, useState } from "react";
import { FaRegHeart } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { useLoaderData, useParams } from "react-router-dom";
import Heading from "./Heading";
import { getStoredCardList, getStoredWishList, setStoredCardList, setStoredWishList } from "./Utility";
import { useCart } from "../Context/Context";
import { toast } from "react-toastify";

const ProductDetails = () => {

    const { incrementCart, incrementWishlist } = useCart();
    const [clickWishList, setClickWishList] = useState(false);

    const { productId } = useParams()
    // console.log(productId)
    const allProducts = useLoaderData()
    // console.log(allProducts);
    const [singleProductCard, setSingleProductCard] = useState({});
    // const [singleProductWishlist, setSingleProductWish] = useState({});

    useEffect(() => {
        const singleProduct = allProducts.find(product => product.product_id === productId)
        setSingleProductCard(singleProduct);
    }, [allProducts, productId])

    const { product_title, price, description, specification, availability, rating, product_image } = singleProductCard;
    // console.log(specification)

    const handleCart = (product) => {
        // console.log(product);

        const storedCart = getStoredCardList();
        const isExist = storedCart.find(cart => cart.product_id === product.product_id);
        if (isExist) {
            toast.error('You have alreday added this product in cart!');
            return;
        }

        setStoredCardList(product)
        incrementCart();
    }
    const handleWishlistBtn = (product) => {
        // console.log(wishProduct)
        // setClickWishList(true);
        setClickWishList(true);

        const storedWishList = getStoredWishList();
        const isExist = storedWishList.find(cart => cart.product_id === product.product_id);
        if (isExist) {
            toast.error('You have alreday added this product in WishList!');
            return;
        }

        setStoredWishList(product);
        incrementWishlist();
    }

    return (
      
        <div className="p-2">
            <div className="bg-purple-600 pt-10 pb-40 px-2 md:px-5">
                <Heading title='Product Details' subtitle="Explore the latest gadgets that will take your experience to the next level. From smart devices to the coolest accessories, we have it all!"></Heading>
            </div>
            <div className="w-[260px] md:w-[75%] mx-auto bg-white border rounded-2xl p-5 -mt-32 ">
                <div className="rounded-2xl md:flex gap-5">
                    <div className="md:w-[300px] border h-auto rounded-2xl place-content-center px-5">
                        <img className="rounded-xl w-full h-[200px] md:border p-2 object-cover " src={product_image} alt="" />
                    </div>
                    <div className="w-2/3">
                        <h1 className="pt-4 text-lg md:text-[28px] font-semibold">{product_title}</h1>
                        <p className="md:text-xl font-semibold text-gray-600  py-2 md:py-3">Price: ${price}</p>
                        <span className="border border-green-500 bg-green-100 text-green-600 p-[2px] px-3 rounded-full">{availability ? "inStock" : "OutOfStock"}</span>
                        <p className="md:text-lg text-gray-600 py-2 md:py-3">{description}</p>
                        <div className="p-2">
                            <h2 className="font-bold text-xl pb-3">Specification:</h2>
                            <ul>
                                {specification &&
                                    specification.map((item, index) =>
                                        <li key={index} className="text-gray-600 list-decimal mx-3 md:mx-10">{item}</li>
                                    )
                                }
                            </ul>
                        </div>
                        <div className="flex items-center gap-1 pt-3">
                            <h4 className="font-bold text-lg">Rating</h4>
                            <img className="w-5 h-5" src="https://img.icons8.com/?size=64&id=h2gP38PFT4zr&format=png" alt="" />
                        </div>
                        <div className="flex gap-5 items-center">
                            <div className="rating rating-sm">
                                <input type="radio" name="rating-6" className="mask mask-star-2 bg-orange-400" />
                                <input
                                    type="radio"
                                    name="rating-6"
                                    className="mask mask-star-2 bg-orange-400"
                                    defaultChecked />
                                <input type="radio" name="rating-6" className="mask mask-star-2 bg-orange-400" />
                                <input type="radio" name="rating-6" className="mask mask-star-2 bg-orange-400" />
                                <input type="radio" name="rating-6" className="mask mask-star-2 bg-orange-400" />
                            </div>
                            <p className="bg-gray-100 px-2 rounded-full">{rating}</p>
                        </div>

                        <div className="flex gap-2 md:gap-4 pt-5 ">

                            <button onClick={() => handleCart(singleProductCard)} className="flex items-center  md:gap-2 bg-primary hover:bg-gray-200 hover:text-black transition duration-200 rounded-md md:rounded-full md:px-4 py-1 text-white text-[14px] pr-2">Add To Card <IoCartOutline size={28} /></button>

                            <button onClick={() => handleWishlistBtn(singleProductCard)} disabled={clickWishList} className={`${clickWishList && 'hover:bg-transparent text-gray-200'} rounded-full p-2 bg-white border hover:bg-gray-200 transition duration-200`}><FaRegHeart size={25} /></button>
                        </div>
                    </div>
                </div>
                
            </div>
        </div>
    );
};

export default ProductDetails;