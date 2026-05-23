import {
  Routes,
  Route,
} from "react-router-dom"

import TableSelection from "./pages/TableSelection"
import AddOrder from "./pages/AddOrder"
import OrderSummary from "./pages/OrderSummary"



function App() {

  return (

    <Routes>

      <Route
        path="/"
        element={<TableSelection />}
      />

      <Route
        path="/add-order/:tableId"
        element={<AddOrder />}
      />

      <Route
        path="/order-summary/:tableId"
        element={<OrderSummary />}
/>

    </Routes>

  )

}

export default App