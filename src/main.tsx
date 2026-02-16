import { createRoot } from "react-dom/client"
import { store } from "@/stores/store.ts"
import { Provider } from "react-redux"

import App from "@/app/App.tsx"

import "@/style.scss"

createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <App />
  </Provider>
)
