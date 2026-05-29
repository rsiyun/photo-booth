import { Outlet } from "react-router";

export function HomeLayout() {
    return (
        <main className="w-full">
            <Outlet />
        </main>
    );
}