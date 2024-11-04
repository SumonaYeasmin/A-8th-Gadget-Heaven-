


const Footer = () => {
    return (
        <footer>
            <h1 className="text-center text-4xl font-bold mb-2 pt-10">Gadget Heaven</h1>
            <p className="text-center text-gray-500 pb-2">Leading the way in cutting-edge technology and innovation.</p>
            <div className="container mx-auto border-t py-9 flex justify-around"></div>
        <div className="footer  flex justify-around gap-10 bg-red-200 text-black p-10 text-">
            <nav className="">
                <h6 className="footer-title">Services</h6>
                <a className="link link-hover">Product Support</a>
                <a className="link link-hover">Order Tracking</a>
                <a className="link link-hover">Shipping & Delivery</a>
                <a className="link link-hover">Returns</a>
            </nav>
            <nav>
                <h6 className="footer-title">Company</h6>
                <a className="link link-hover">About us</a>
                <a className="link link-hover">Careers</a>
                <a className="link link-hover">Contact</a>
                
            </nav>
            <nav>
                <h6 className="footer-title">Legal</h6>
                <a className="link link-hover">Terms of use</a>
                <a className="link link-hover">Privacy policy</a>
                <a className="link link-hover">Cookie policy</a>
            </nav>
        </div>
        </footer>
    );
};

export default Footer;