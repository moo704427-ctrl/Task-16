import { Route, Routes } from "react-router-dom";
import PublicLayout from "../Layouts/PublicLayout";
import LogIn from "../pages/Authentication/LogIn";
import SignUp from "../pages/Authentication/SignUp";
import HomePageBeforeLogIn from "../pages/App/HomePageBeforeLogIn";
import NotFound from "../pages/NotFound";
import ForgetPassword from "../pages/Authentication/ForgetPassword";
import ResetPassword from "../pages/Authentication/ResetPassword";
import AddCode from "../pages/Authentication/AddCode";

export default function AppRoutes() {
    return (
        <>
            <Routes>
                <Route element={<PublicLayout />}>
                    {/* Auth */}
                    <Route path="/login" element={<LogIn />} />
                    <Route path="/signup" element={<SignUp />} />
                    <Route path="/forget-password" element={<ForgetPassword />} />
                    <Route path="/add-code" element={<AddCode />} />
                    <Route path="/reset-password" element={<ResetPassword />} />

                    {/* App */}
                    <Route path="/" element={<HomePageBeforeLogIn />} />
                </Route>

                <Route path="*" element={<NotFound />} />
            </Routes>
        </>
    );
}
