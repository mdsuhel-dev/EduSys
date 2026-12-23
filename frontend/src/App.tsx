import { Toaster } from "sonner";
import { AppRoutes } from "./routes/AppRoutes";


export default function App() {
  return (
    <div>
      {/* richColors gives automatic green for success and red for errors */}
      <Toaster position="top-right" richColors />

      <AppRoutes />
      
    </div>
  )
}
