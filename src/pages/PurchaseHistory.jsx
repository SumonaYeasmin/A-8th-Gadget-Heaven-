import { useEffect, useState } from "react";
import { getStoredHistory, removeHistoryStoredData, setStoredHistory } from "../Components/Utility";
import Heading from "../Components/Heading";
import { Helmet } from "react-helmet-async";

const PurchaseHistory = () => {

    const [history, setHistory] = useState([]);

    useEffect(() => {
        const storedHistoryProduct = getStoredHistory();
        setHistory(storedHistoryProduct);
    }, [])
    // console.log(history)

    const clearHistory = () => {
        setHistory(removeHistoryStoredData());
    }

    return (
        <div>
            <Helmet>
                <title>Purchase History / Gadget heaven</title>
            </Helmet>
            <div className="bg-purple-600 pt-10 pb-20 p-1 md:px-10">
                <Heading title='Purchase History' subtitle="Explore the latest gadgets that will take your experience to the next level. From smart devices to the coolest accessories, we have it all!"></Heading>
            </div>
            <div className='container mx-auto mt-10'>
                <div className='flex flex-col md:flex-row justify-between items-center gap-5 mb-5 px-2'>
                    <h1 className='text-2xl font-semibold'>All Purchase Product History</h1>
                    <button onClick={() => clearHistory()} disabled={history.length === 0} className={`${history.length === 0 && '!bg-gray-300 !text-white !border-gray-200'} rounded-full border border-primary text-primary bg-white px-4 py-2 hover:bg-purple-200 transition duration-200 font-semibold`}>Clear History</button>
                </div>
                {
                    history.map((product, index) =>
                        <div className='px-2' key={index}>
                            <div className='flex flex-col md:flex-row gap-6 bg-white  rounded-2xl p-5 mb-5 border'>
                                <div className='md:w-2/6 border rounded-xl flex justify-center items-center'>
                                    <img className='md:h-[200px] h-[230px]' src={product.product_image} alt="Gadgets..." />
                                </div>
                                <div>
                                    <div>
                                        <h2 className='text-xl font-semibold'>{product.product_title}</h2>
                                        <p className='text-gray-600 text-lg py-1'>{product.description}</p>
                                        <div className='flex  gap-10'>
                                            <p className='text-lg font-medium'>Price: ${product.price}</p>
                                            <p className='text-lg font-medium'>Rating: {product.rating}</p>
                                        </div>
                                    </div>
                                    <div>
                                        <h2 className="font-bold text-xl pb-1 mt-4">Specification:</h2>
                                        <ul>
                                            {product.specification &&
                                                product.specification.map((item, index) =>
                                                    <li key={index} className="text-gray-600 list-decimal mx-10">{item}</li>
                                                )
                                            }
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )
                }
            </div>
        </div>
    );
};

export default PurchaseHistory;