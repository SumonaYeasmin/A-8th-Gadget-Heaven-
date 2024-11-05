

const getStoredCardList = ()=>{
    const storedCard = localStorage.getItem('card');
    if(storedCard){
        const storedCardInt = JSON.parse(storedCard);
        // console.log(storedCardInt);
        return storedCardInt;
    }
    else{
        return [];
    }
}

const setStoredCardList =(product)=>{
    const storedCardList = getStoredCardList();

    const isExist = storedCardList.find(item => item.product_id === product.product_id);

    if(isExist){
        return alert('Already added this card');
    }
    else{
        storedCardList.push(product);
        const storedCardListStr = JSON.stringify(storedCardList);
        localStorage.setItem('card', storedCardListStr);
    }
}

export {setStoredCardList, getStoredCardList};