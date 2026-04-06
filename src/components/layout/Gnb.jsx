import React from "react";
import { Link } from "react-router-dom";
import { routes } from "../../routes/router";

const Gnb = () => {
    // App -> children 에서 handle.title이 있는 라우트만 필터링하여 메뉴로 사용
    const menuItems = routes[0].children.filter((route) => route.handle && route.handle.title);

    return (
        <ul className="gnb">
            {menuItems.map((menu) => {
                // 서브메뉴의 첫 번째 항목 경로를 대표 링크로 사용
                const firstSubmenu = menu.children?.[0];
                const mainLink = firstSubmenu
                    ? `/${menu.path}${firstSubmenu.index ? "" : "/" + firstSubmenu.path}`
                    : `/${menu.path}`;

                return (
                    <li key={menu.path}>
                        <Link to={mainLink}>
                            <span>{menu.handle.title}</span>
                        </Link>
                        {menu.children && (
                            <ul>
                                {menu.children.map((submenu) => (
                                    <li key={submenu.path || "index"}>
                                        <Link
                                            to={`/${menu.path}${
                                                submenu.index ? "" : "/" + submenu.path
                                            }`}
                                        >
                                            {submenu.handle?.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </li>
                );
            })}
        </ul>
    );
};

export default Gnb;
