import { Outlet } from "react-router-dom";
import Footer from "../Components/Footer";
import NavBar from "../Components/NavBar";


const MainLayout = () => {
    return (
        <div>
            {/* navbar */}
            <NavBar></NavBar>
            <div className="min-h-[calc(100vh-228px)] py-12">
                <Outlet></Outlet>
            </div>
            {/* dunamic section */}

            {/* footer */}
            <Footer></Footer>
        </div>
    );
};

export default MainLayout;