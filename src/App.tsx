import { ThemeProvider } from "styled-components";
import GlobalStyle from "./styles/GlobalStyle.tsx";
import { darkTheme, lightTheme } from "./styles/theme.ts";
import { RouterProvider } from "react-router";
import GetRouter from "./router/GetRouter.tsx";
import { useThemeStore } from "./stores/themeStore.ts";

function App() {
    const { theme } = useThemeStore();
  return (
      <ThemeProvider theme={theme === "light" ? lightTheme : darkTheme}>
          <GlobalStyle />
          <RouterProvider router={GetRouter}/>
      </ThemeProvider>
  )

}

export default App;