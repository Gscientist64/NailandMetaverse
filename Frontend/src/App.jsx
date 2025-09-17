  import "./App.scss";
import {
  createBrowserRouter,
  RouterProvider,
  Outlet,
  Navigate,
  useLocation,
  // Navigate,
} from "react-router-dom";

import Home from "./pages/home/Home";
import Login from "./pages/auth/login/Login";
import Register from "./pages/auth/register/Register";
import ForgotPassword from "./pages/auth/forgotPassword/ForgotPassword";
import ResetPassword from "./pages/auth/resetPassword/ResetPassword";
import ConfirmAccount from "./pages/auth/confirmAccount/ConfirmAccount";
import InterestTags from "./pages/auth/interesTags/InterestTags";
import SetUpProfile from "./pages/auth/setupProfile/SetUpProfile";
import EnterCode from "./pages/auth/enterCode/EnterCode";
import PasswordChanged from "./pages/auth/passwordChanged/PasswordChanged";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Profile from "./pages/profile/Profile";
import ProfileEdit from "./pages/editprofile/EditProfile";
import MainHeader from "./components/mainHeader/MainHeader";
import { Paths } from "./utilities/path";
import ScanChat from "./pages/scanChat/ScanChat";
import ScanResults from "./pages/scanChat/scanResults/ScanResults";
import CommunityChat from "./pages/scanChat/communityChat/CommunityChat";
import PrivateChat from "./pages/scanChat/privateChat/PrivateChat";
import CurrentCommunityChat from "./pages/scanChat/currentCommunityChat/CurrentCommunityChat";
import CurrentPrivateChat from "./pages/scanChat/currentPrivateChat/CurrentPrivateChat";
import Chat from "./pages/chat/Chat";
import Landing from "./pages/Landing";
import ScanSetup from "./pages/scanChat/scanSetup/ScanSetup";
import Settings from "./pages/settings/Settings";
import CreatedCommunity from "./components/profile/createdCommunity/createdCommunity";
import FollowedCommunity from "./components/profile/followedCommunity/FollowedCommunity";
import ProfilePost from "./components/profile/profilePost/ProfilePost";
import AuthGuard from "./components/authGuard/AuthGuard";
import PrivateBar from "./components/scanChat/privateBar/PrivateBar";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setCredentials } from "./redux/slices/authSlice";
import { loadUserFromStorage } from "./utilities/authHelpers";
import { getAuth, getAccessToken } from "./api/requestHandler";



function App() {
  const dispatch = useDispatch();

  useEffect(() => {
  const user = getAuth();
  const token = getAccessToken("USER_TOKEN");
  if (user && token) {
    dispatch(setCredentials({ user, token }));
  }
}, [dispatch]);

  const Layout = () => {
    const location = useLocation();

    const isLandingPage = location.pathname === Paths.HOME_ROUTE;
    return (
      <div className="main-wrapper">
        <div className="main-content">
          {!isLandingPage && <MainHeader />}
          <Outlet />
        </div>
      </div>
    );
  };

  const AuthLayout = () => {
    return (
      <div className="auth-wrapper">
        <Outlet />
      </div>
    );
  };

  // const ProfileLayout = () => {
  //   return (
  //     <div className="auth-wrapper">
  //       <Outlet />
  //     </div>
  //   );
  // };

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,

      children: [
        {
          path: "/",
          element: <Landing />,
        },
        {
          path: Paths.CHAT_ROUTE,
          element: <Navigate to={Paths.PRIVATECHAT_ROUTE} replace />,
        },

        // {
        //   path: Paths.LANDING_ROUTE,
        //   element: <Home />,
        // },
        // {
        //   path: Paths.PROFILE_ROUTE,
        //   element: <Profile />,
        //   children: [
        //     {
        //       path: `${Paths.PROFILE_ROUTE}/created-community`,
        //       element: <CreatedCommunity />,
        //     },
        //     {
        //       path: `${Paths.PROFILE_ROUTE}/followed-community`,
        //       element: <FollowedCommunity />,
        //     },
        //     { path: `${Paths.PROFILE_ROUTE}/posts`, element: <ProfilePost /> },
        //     { path: Paths.PROFILEEDIT_ROUTE, element: <ProfileEdit /> },
        //   ],
        // },
        // {
        //   path: Paths.SCANCHAT_ROUTE,
        //   element: <ScanChat />,
        // },
        // {
        //   path: Paths.SCANCHATRESULTS_ROUTE,
        //   element: <ScanResults />,
        // },
        // {
        //   path: Paths.COMMUNITYCHAT_ROUTE,
        //   element: <CommunityChat />,
        // },
        // {
        //   path: Paths.PRIVATECHAT_ROUTE,
        //   element: <PrivateChat />,
        // },
        // {
        //   path: Paths.CHAT_ROUTE,
        //   element: <CurrentPrivateChat />,
        //   children: [{ path: Paths.CHATID_ROUTE, element: <PrivateBar /> }],
        // },
        // {
        //   path: Paths.CURRENTCOMMUNITYCHAT_ROUTE,
        //   element: <CurrentCommunityChat />,
        // },

        // {
        //   path: Paths.SCANCHATSETUP_ROUTE,
        //   element: <ScanSetup />,
        // },
        // {
        //   path: Paths.HOME_ROUTE,
        //   element: <Landing />,
        // },

        // { path: Paths.SETTINGS_ROUTE, element: <Settings /> },
        {
          element: <AuthGuard />,
          children: [
            {
              path: Paths.LANDING_ROUTE,
              element: <Home />,
            },
            {
              path: Paths.PROFILE_ROUTE,
              element: <Profile />,
          children: [
            {path: `${Paths.PROFILE_ROUTE}/created-community`,
             element: <CreatedCommunity/>,
          },
            {path: `${Paths.PROFILE_ROUTE}/followed-community`,
            element: <FollowedCommunity/>,
          },
            {path: `${Paths.PROFILE_ROUTE}/posts`,
            element: <ProfilePost/>,
          },
          ]
            },
            {
              path: Paths.SCANCHAT_ROUTE,
              element: <ScanChat />,
            },
            {
              path: Paths.SCANCHATRESULTS_ROUTE,
              element: <ScanResults />,
            },
            {
              path: Paths.COMMUNITYCHAT_ROUTE,
              element: <CommunityChat />,
            },
            {
              path: Paths.PRIVATECHAT_ROUTE,
              element: <PrivateChat />,
            },
            {
              path: Paths.CURRENTPRIVATECHAT_ROUTE,
              element: <CurrentPrivateChat />,
            },
            {
              path: Paths.CURRENTCOMMUNITYCHAT_ROUTE,
              element: <CurrentCommunityChat />,
            },

            {
              path: Paths.SCANCHATSETUP_ROUTE,
              element: <ScanSetup />,
            },
            {
              path: Paths.HOME_ROUTE,
              element: <Landing />,
            },
            { path: Paths.PROFILEEDIT_ROUTE,
          element: <ProfileEdit />
        },
        {path: Paths.SETTINGS_ROUTE,
          element: <Settings/>
        }
          ],
        },
      ],
    },
    {
      path: Paths.AUTH_ROUTE,
      element: <AuthLayout />,
      children: [
        {
          path: Paths.LOGIN_ROUTE,
          element: <Login />,
        },
        {
          path: Paths.REGISTER_ROUTE,
          element: <Register />,
        },
        {
          path: Paths.FORGOTPASSWORD_ROUTE,
          element: <ForgotPassword />,
        },
        {
          path: Paths.CONFIRMACCOUNT_ROUTE,
          element: <ConfirmAccount />,
        },
        {
          path: Paths.INTERESTTAGS_ROUTE,
          element: <InterestTags />,
        },
        {
          path: Paths.SETUPPROFILE_ROUTE,
          element: <SetUpProfile />,
        },
        {
          path: "reset-password/:resetToken",
          element: <ResetPassword />,
        },
        {
          path: Paths.ENTERCODE_ROUTE,
          element: <EnterCode />,
        },
        {
          path: Paths.PASSWORDCHANGE_ROUTE,
          element: <PasswordChanged />,
        },
      ],
    },
  ]);

  return (
    <div className="app">
      <RouterProvider router={router} />
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </div>
  );
}

export default App;
