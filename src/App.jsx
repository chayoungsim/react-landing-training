import { Outlet } from "react-router-dom";
import "./styles/style.scss";
import Header from "./components/layout/Header.jsx";





function App() {
    return (
        <>
            <Header />
            <div id="container">
                {/* 👇 라우팅된 페이지 컴포넌트가 이 자리에 렌더링됩니다. */}
                <Outlet />
            </div>
        </>
    );
}

export default App;
