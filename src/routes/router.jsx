import { createBrowserRouter } from "react-router-dom";
import App from "../App.jsx";
import NotFound from "../NotFound.jsx";
import Main from "../pages/main/Main";
import Intro from "../pages/product/Intro";
import Collaborative from "../pages/product/Collaborative";
import Mobile from "../pages/product/Mobile";
import Customized from "../pages/product/Customized";
import Company from "../pages/company/Company";
import History from "../pages/company/History";
import Newsroom from "../pages/newsroom/Newsroom";
import News from "../pages/newsroom/News";
import Support from "../pages/support/Support";
import Faq from "../pages/support/Faq";

export const routes = [
    {
        path: "/",
        element: <App />,
        errorElement: <NotFound />,
        children: [
            {
                index: true,
                element: <Main />,
            },
            {
                path: "product",
                handle: { title: "Product" },
                children: [
                    { path: "intro", element: <Intro />, handle: { title: "Intro" } },
                    { path: "collaborative", element: <Collaborative />, handle: { title: "Collaborative" } },
                    { path: "mobile", element: <Mobile />, handle: { title: "Mobile" } },
                    { path: "custom", element: <Customized />, handle: { title: "Customized" } },
                ],
            },
            {
                path: "company",
                handle: { title: "Company" },
                children: [
                    { index: true, element: <Company />, handle: { title: "Company" } },
                    { path: "history", element: <History />, handle: { title: "History" } },
                ],
            },
            {
                path: "newsroom",
                handle: { title: "Newsroom" },
                children: [
                    { index: true, element: <Newsroom />, handle: { title: "Press Release" } },
                    { path: "news", element: <News />, handle: { title: "News" } },
                ],
            },
            {
                path: "support",
                handle: { title: "Support" },
                children: [
                    { index: true, element: <Support />, handle: { title: "Support" } },
                    { path: "faq", element: <Faq />, handle: { title: "FAQ" } },
                ],
            },
        ],
    },
];

const router = createBrowserRouter(routes);

export default router;
