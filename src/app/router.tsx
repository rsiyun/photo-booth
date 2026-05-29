// src/app/router.jsx

import { createBrowserRouter } from "react-router";

import { MainLayout } from "../layout/MainLayout";
import { HomePage } from "../pages/HomePage";
import ResultPage from "../pages/ResultPage";
import { HomeLayout } from "../layout/HomeLayout";
import PhotoboothPage from "../pages/PhotoboothPage";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: HomeLayout,
        children: [
            {
                index: true,
                Component: HomePage,
            },
        ],
    },
    {
        path: "/photobooth",
        Component: MainLayout,
        children: [
            {
                index: true,
                Component: PhotoboothPage,
            },
            {
                path: "result",
                Component: ResultPage,
            },
            // {
            //     path: "print",
            //     Component: ResultPage,
            // },
        ]
    }
]);