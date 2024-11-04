import { Outlet, useLoaderData } from "react-router-dom";
import Banner from "../Components/Banner";
import Categories from "../Components/Categories";


const Home = () => {

    const categories = useLoaderData();
    // console.log(categories);

    return (
        <div>
            {/* <h3>This is Home Page</h3> */}
            {/* Banner  */}
            <Banner></Banner>
            <div className="container mx-auto">
                <h1 className="text-center font-bold text-3xl my-8">Explore Cutting-Edge Gadgets</h1>
                <div className="grid grid-cols-12 gap-10">
                    <div className="col-span-2 bg-white shadow-2xl">
                        <Categories categories={categories}/>
                    </div>
                    <div className="col-span-10 ">
                        <Outlet />
                    </div>
                </div>
            </div>
            {/* Categories Tab section */}
            {/* Daynamic section */}

        </div>
    );
};

export default Home;