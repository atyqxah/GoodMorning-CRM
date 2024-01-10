import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navigate } from "react-router-dom";

import { Suspense, lazy } from "react";
import "./App.css";

const Loading = lazy(() => import("./components/Loading.js"));
const Landing = lazy(() => import("./pages/Landing.js"));
const Login = lazy(() => import("./pages/Login.js"));
const Verify = lazy(() => import("./pages/Verify.js"));
const Register = lazy(() => import("./pages/Register.js"));
const Home = lazy(() => import("./pages/Home.js"));
const Upload = lazy(() => import("./pages/Upload.js"));
const PointShop = lazy(() => import("./pages/PointShop.js"));
const RewardInfo = lazy(() => import("./pages/RewardInfo.js"));
const RedeemDetails = lazy(() => import("./pages/RedeemDetails.js"));

function App() {
  return (
    <div className="App" >
      {" "}
      <BrowserRouter>
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/landing" element={<Landing />} />
            <Route path="/loading" element={<Loading />} />
            <Route path="/login" element={<Login />} />
            <Route path="/verify" element={<Verify />} />
            <Route path="/register" element={<Register />} />
            <Route path="/home" element={<Home />} />
            <Route path="/upload" element={<Upload />} />
            <Route path="/pointShop" element={<PointShop />} />
            <Route path="/redeem/details" element={<RedeemDetails />} />
            <Route path="/reward/info" element={<RewardInfo />} />
            {/*<Route path="/letsPlay" element={<LetsPlay />} />
            <Route path="/miniGame" element={<MiniGame />} />
            <Route path="/upload" element={<Upload />} />
            <Route path="/rewards/submissions" element={<Rewards />} /> */}
            <Route path="*" element={<Navigate to="/landing" />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </div >
  );
}

export default App;
