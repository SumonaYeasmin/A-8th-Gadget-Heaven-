import React, { createContext, useContext, useState } from 'react';
import { getStoredCardList, getStoredWishList } from '../Components/Utility';
// import { getStoredCart, getStoredWishlist } from './addToDb';

const Context = createContext();

export const useCart = () => useContext(Context);

export const ContextProvider = ({ children }) => {

    // const storedCart = getStoredCart();
    // const storedWishlist = getStoredWishlist();
    // console.log(storedCart.length);
    const storedCart = getStoredCardList();
    const storedWishList = getStoredWishList()

    const [cartCount, setCartCount] = useState(storedCart.length);
    const [wishlistCount, setWishlistCount] = useState(storedWishList.length);
    // const [cartCount, setCartCount] = useState(storedCart.length);
    // const [wishlistCount, setWishlistCount] = useState(storedWishlist.length);

    const incrementCart = () => setCartCount(cartCount + 1);
    const incrementWishlist = () => setWishlistCount(wishlistCount + 1);

    return (
        <Context.Provider value={{ cartCount, wishlistCount, incrementCart, incrementWishlist, setCartCount }}>
            {children}
        </Context.Provider>
    );
};