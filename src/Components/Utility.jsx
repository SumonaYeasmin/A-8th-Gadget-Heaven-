

const getStoredCardList = () => {
    const storedCard = localStorage.getItem('card');
    if (storedCard) {
        const storedCardInt = JSON.parse(storedCard);
        // console.log(storedCardInt);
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
        return alert('Already added this card');
    }
    else {
        storedCardList.push(product);
        const storedCardListStr = JSON.stringify(storedCardList);
        localStorage.setItem('card', storedCardListStr);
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
        alert('Already added thid product');
    }
    else {
        storedWishList.push(wishList);
        const stordWishListStr = JSON.stringify(storedWishList)
        localStorage.setItem('wish-list', stordWishListStr);
    }
}

// Remove all cart list data from local storage
const removeCartStoredData = () => {
    localStorage.setItem('card', JSON.stringify([]));
    return [];
}

export { setStoredCardList, getStoredCardList, setStoredWishList, getStoredWishList, removeCartStoredData };