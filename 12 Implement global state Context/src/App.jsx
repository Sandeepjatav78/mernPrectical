import { UserProvider } from "./context/UserContext";
import Home from "./pages/Home";
import Profile from "./pages/Profile";

function App() {
  return (
    <UserProvider>
      <Home />
      <Profile />
    </UserProvider>
  );
}

export default App;
