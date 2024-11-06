import { Outlet, useLoaderData } from "react-router-dom";
import Banner from "../Components/Banner";
import Categories from "../Components/Categories";
import { Helmet } from "react-helmet-async";


const Home = () => {

    const categories = useLoaderData();
    // console.log(categories);

    return (
        <div>
            {/* <h3>This is Home Page</h3> */}
            {/* Banner  */}
            <Helmet>
                <title>Home / Gadget Heaven</title>
            </Helmet>
            <Banner></Banner>
            <div className="container mx-auto">
                <h1 className="p-1 text-center font-bold text-xl md:text-3xl my-8">Explore Cutting-Edge Gadgets</h1>
                <div className="flex flex-col md:flex-row gap-4 lg:gap-10 px-2">
                    <div className="md:w-1/5">
                        <Categories categories={categories}/>
                    </div>
                    <div className="md:w-4/5">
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