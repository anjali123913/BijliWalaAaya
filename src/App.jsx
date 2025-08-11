import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Onboarding1 from "./screens/Onboarding1";
import Onboarding2 from "./screens/Onboarding2";
import Onboarding3 from "./screens/Onboarding3";
import Onboarding4 from "./screens/Onboarding4";
import LanguageSelect from "./screens/LanguageSelect";
import MobileInput from "./screens/MobileInput";
import OTPVerification from "./screens/OTPVerification";
import UserDetails from "./screens/UserDetails";
import HomeScreen from "./screens/HomeScreen";
import MainCategory from "./screens/MainCategory";
import SubCategory from "./screens/SubCategory";
import ChildCategory from "./screens/ChildCategory";
import DeepCategory from "./screens/DeepCategory";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Onboarding1 />} />
        <Route path="/onboarding2" element={<Onboarding2 />} />
        <Route path="/onboarding3" element={<Onboarding3 />} />
        <Route path="/onboarding4" element={<Onboarding4 />} />
        <Route path="/language" element={<LanguageSelect />} />
        <Route path="/mobile" element={<MobileInput />} />
        <Route path="/otp" element={<OTPVerification />} />
        <Route path="/details" element={<UserDetails />} />
        <Route path="/home" element={<HomeScreen />} />
        <Route path="/main-category" element={<MainCategory />} />
        <Route path="/sub-category" element={<SubCategory />} />
        <Route path="/child-category" element={<ChildCategory />} />
        <Route path="/deep-category" element={<DeepCategory />} />
      </Routes>
    </Router>
  );
}
