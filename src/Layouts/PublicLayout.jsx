import HeaderBeforeLogIn from "../components/HeaderBeforeLogIn";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";

export default function PublicLayout() {
    return (
        <>
            <HeaderBeforeLogIn />
            <Outlet />
            <Footer />
        </>
    );
}
