import { RouterProvider } from "react-router";

import { router } from "./routes";
import { AppProvider } from "./context/provider/AppProvider";
import { ThemeProvider } from "./context/provider/ThemeProvider";

export default function App() {
    return (
        <AppProvider>
            <ThemeProvider>
                <RouterProvider router={router} />
            </ThemeProvider>
        </AppProvider>
    );
}

