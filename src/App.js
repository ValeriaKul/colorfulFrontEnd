import Header from "../src/components/Header/Header";
import BurgerMenu from "./components/BurgerMenu/BurgerMenu";
import CoursesPage from "./pages/Curses/CoursesPage";
import LiveEditorPage from "./pages/LiveEditorPage/LiveEditorPage";
import MainPage from "./pages/MainPage/MainPage";
import WhyUsPage from "./pages/WhyUsPage/WhyUsPage";
import { ModalProvider } from "./contexts/ModalContext";

function App() {
  return (
    <div className="App">
      <ModalProvider>
        <Header />
        <BurgerMenu />
        <MainPage />
        <WhyUsPage />
        <CoursesPage />
        <LiveEditorPage />
      </ModalProvider>
    </div>
  );
}

export default App;
