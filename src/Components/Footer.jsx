


const Footer = () => {
    return (
        <footer >
            <h1 className="text-center text-2xl md:text-3xl font-bold mb-2  md:pt-8 lg:pt-10">Gadget Heaven</h1>
            <p className="text-center text-gray-500 pb-2">Leading the way in cutting-edge technology and innovation.</p>
            <div className="container mx-auto border-t py-3 lg:py-9 flex justify-around"></div>
        <div className="footer px-2 flex justify-around text-[#09080F99] text-[14px] md:text-[16px] p-3">
            <nav className="">
                <h6 className="font-bold text-lg">Services</h6>
                <a className="link link-hover">Product Support</a>
                <a className="link link-hover">Order Tracking</a>
                <a className="link link-hover">Shipping & Delivery</a>
                <a className="link link-hover">Returns</a>
            </nav>
            <nav>
                <h6 className="font-bold text-lg">Company</h6>
                <a className="link link-hover">About us</a>
                <a className="link link-hover">Careers</a>
                <a className="link link-hover">Contact</a>
                
            </nav>
            <nav>
                <h6 className="font-bold text-lg">Legal</h6>
                <a className="link link-hover">Terms of use</a>
                <a className="link link-hover">Privacy policy</a>
                <a className="link link-hover">Cookie policy</a>
            </nav>
        </div>
        </footer>
    );
};

export default Footer;