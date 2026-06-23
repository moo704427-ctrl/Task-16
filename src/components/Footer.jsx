import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <>
            <footer className="bg-[#3B2F4A] flex items-center justify-center flex-col gap-4 px-15 pt-30 pb-40 mt-28 text-white">
                <div className="footer-links w-full flex items-center justify-between border-b border-solid border-[#FFFFFF33] pb-4">
                    <div className="website-links flex items-center justify-center gap-10">
                        <Link to="/" className="logo flex items-center justify-center gap-2">
                            <img src="../src/assets/Icons/book-bookmark.png" alt="Icon Book" />
                            <span className="font-normal text-[14px] leading-[100%]">Bookshop</span>
                        </Link>

                        <ul className="flex items-center justify-center gap-6">
                            <li>
                                <Link
                                    to="/"
                                    className="font-semibold text-[16px] leading-[100%] hover:text-[#EAA451] duration-300 ease-out">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/books"
                                    className="font-semibold text-[16px] leading-[100%] hover:text-[#EAA451] duration-300 ease-out">
                                    Books
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/about-us"
                                    className="font-semibold text-[16px] leading-[100%] hover:text-[#EAA451] duration-300 ease-out">
                                    About Us
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div className="social-links">
                        <ul className="flex items-center justify-center gap-6">
                            <li>
                                <img src="../src/assets/Icons/facebook-footer-icon.png" alt="facebook icon" />
                            </li>
                            <li>
                                <img src="../src/assets/Icons/instagram-footer-icon.png" alt="instagram icon" />
                            </li>
                            <li>
                                <img src="../src/assets/Icons/youtube-footer-icon.png" alt="youtube icon" />
                            </li>
                            <li>
                                <img src="../src/assets/Icons/x-footer-icon.png" alt="x icon" />
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="lang-rights w-full flex items-center justify-between">
                    <div className="copy-rights font-normal text-[14px] leading-[150%]">
                        {"<Developed By> EraaSoft <All Copy Rights Reserved @2024>"}
                    </div>

                    <div className="lang flex items-center gap-4">
                        <img src="../src/assets/Icons/earth-footer-icon.png" alt="earth icon" />
                        <input
                            type="text"
                            placeholder="English"
                            className="py-1 ps-2 pe-4 font-light text-[14px] leading-[150%] outline-0 border border-solid border-[#FFFFFF80] rounded-lg"
                        />
                        <button className="absolute right-16 cursor-pointer">
                            <img src="../src/assets/Icons/arrow-left.png" alt="arrow left" />
                        </button>
                    </div>
                </div>
            </footer>
        </>
    );
}
