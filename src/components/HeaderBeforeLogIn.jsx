import { Link } from "react-router-dom";

export default function HeaderBeforeLogIn() {
    return (
        <>
            <header className="bg-[#FFFFFF33] py-6 px-35 absolute top-0 left-0 w-full flex items-center justify-between text-white">
                <div className="container flex items-center justify-start gap-6">
                    <Link
                        to="/"
                        className="logo flex items-center justify-center gap-2 border-e border-solid border-[#FFFFFF4D] pe-6">
                        <img src="../src/assets/Icons/book-bookmark.png" alt="Icon Book" />
                        <span className="font-normal text-[16px] leading-[100%]">Bookshop</span>
                    </Link>
                    <nav>
                        <ul className="flex items-center justify-center gap-10">
                            <li>
                                <Link
                                    to="/"
                                    className="font-semibold text-[18px] leading-[100%] hover:text-[#EAA451] duration-300 ease-out">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/books"
                                    className="font-semibold text-[18px] leading-[100%] hover:text-[#EAA451] duration-300 ease-out">
                                    Books
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/about-us"
                                    className="font-semibold text-[18px] leading-[100%] hover:text-[#EAA451] duration-300 ease-out">
                                    About Us
                                </Link>
                            </li>
                        </ul>
                    </nav>
                </div>
                <div className="authBtn flex items-center justify-end gap-3 w-[40%]">
                    <Link
                        to="/login"
                        className="py-3 px-4 bg-[#D9176C] text-white rounded-lg font-semibold text-[16px] leading-[100%] hover:bg-transparent hover:border hover:border-solid hover:border-[#D9176C] hover:text-[#D9176C] hover:font-bold duration-300 ease-out">
                        Log In
                    </Link>
                    <Link
                        to="/signup"
                        className="py-3 px-4 bg-white text-[#D9176C] border border-solid border-[#D9176C] rounded-lg font-semibold text-[16px] leading-[100%]">
                        Sign Up
                    </Link>
                </div>
            </header>
        </>
    );
}
