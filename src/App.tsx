import { RouterProvider } from "react-router";
import routes from "./routes";
import { AuthProvider } from "./context/auth.context";
import { Toaster } from "react-hot-toast";
function App() {
  return (
    <AuthProvider>
      <RouterProvider router={routes} />
      <Toaster position="top-right" />
    </AuthProvider>
  );
}

export default App;
