import {BrowserRouter as Router,Routes, Route} from 'react-router-dom';
import Dashboard from './pages/dashboard';
import LoginPage from './pages/loginPage';
import NewSalePage from './pages/newSalePage';
import ReceiptPage from './pages/receiptPage';
import ProductsPage from './pages/productsPage';
import AddProductsPage from './pages/addProductsPage';
import EditProductsPage from './pages/editProductsPage';
import CategoriesPage from './pages/categoriesPage';
import StockPage from './pages/stockPage';
import SalesHistoryPage from './pages/salesHistoryPage';
import CustomersPage from './pages/customersPage';
import ReportsPage from './pages/reportsPage';
import SettingsPage from './pages/settingsPage';
import UsersPage from './pages/usersPage';
import NotFoundPage  from './pages/notFoundPage'

const App = () => {
  return (
    <div>
      <Router>
        <Routes>
          <Route path='/' element={<Dashboard/>}/>
          <Route path='/loginPage' element={<LoginPage/>}/>
          <Route path='/newSalePage' element={<NewSalePage/>}/>
          <Route path='/receiptPage' element={<ReceiptPage/>}/>
          <Route path='/productsPage' element={<ProductsPage/>}/>
          <Route path='/addProductsPage' element={<AddProductsPage/>}/>
          <Route path='/editProductsPage' element={<EditProductsPage/>}/>
          <Route path='/categoriesPage' element={<CategoriesPage/>}/>
          <Route path='/stockPage' element={<StockPage/>}/>
          <Route path='/salesHistoryPage' element={<SalesHistoryPage/>}/>
          <Route path='/customersPage' element={<CustomersPage/>}/>
          <Route path='/reportsPage' element={<ReportsPage/>}/>
          <Route path='/settingsPage' element={<SettingsPage/>}/>
          <Route path='/usersPage' element={<UsersPage/>}/>
          <Route path='/notFoundPage' element={<NotFoundPage/>}/>
         
        </Routes>
      </Router>
      
      
    </div>
  )
}

export default App
