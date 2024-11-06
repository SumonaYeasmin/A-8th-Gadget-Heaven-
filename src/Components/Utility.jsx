import { toast } from "react-toastify";


const getStoredCardList = () => {
    const storedCard = localStorage.getItem('card');
    if (storedCard) {
        const storedCardInt = JSON.parse(storedCard);
        return storedCardInt;
    }
    else {
        return [];
    }
}

const setStoredCardList = (product) => {
    const storedCardList = getStoredCardList();

    const isExist = storedCardList.find(item => item.product_id === product.product_id);

    if (isExist) {
        return toast.error('Already added this card');
    }
    else {
        storedCardList.push(product);
        const storedCardListStr = JSON.stringify(storedCardList);
        localStorage.setItem('card', storedCardListStr);
        toast.success('Successfully added this product to card.')
    }
}

const getStoredWishList = () => {
    const stordWish = localStorage.getItem('wish-list')
    if (stordWish) {
        const stordWishListInt = JSON.parse(stordWish)
        return stordWishListInt;

    }
    else {
        return [];
    }
}
const setStoredWishList = (wishList) => {
    const storedWishList = getStoredWishList();
    const isExist = storedWishList.find(item => item.product_id === wishList.product_id)
    if (isExist) {
        toast.error('Already added thid product');
    }
    else {
        storedWishList.push(wishList);
        const stordWishListStr = JSON.stringify(storedWishList)
        localStorage.setItem('wish-list', stordWishListStr);
        toast.success("Successfully added this product to Wishlist.")
    }
}

const getStoredHistory = () => {
    const storedHistory = localStorage.getItem('history');
    if (storedHistory) {
        const storedHistoryInt = JSON.parse(storedHistory);
        return storedHistoryInt;
    }
    else {
        return [];
    }
}

const setStoredHistory = (product) => {
    const storedPreviousHistory = getStoredHistory();
    storedPreviousHistory.push(product);
    localStorage.setItem('history', JSON.stringify(storedPreviousHistory));
}

// Remove all cart list data from local storage
const removeCartStoredData = () => {
    localStorage.setItem('card', JSON.stringify([]));
    return [];
}

// Remove History
const removeHistoryStoredData = () => {
    toast.success("Clear All Products in History.")
    localStorage.setItem('history', JSON.stringify([]));
    return [];
}

export { setStoredCardList, getStoredCardList, setStoredWishList, getStoredWishList, removeCartStoredData, setStoredHistory, getStoredHistory, removeHistoryStoredData };