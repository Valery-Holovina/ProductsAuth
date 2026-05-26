//npx create-react-app my-app
//cd my-app
//npm start


import './App.css';
import '../src/components/UI/Input'
import Input from '../src/components/UI/Input';
import './containers/ProductAuth/ProductAuth'
import ProductAuth from './containers/ProductAuth/ProductAuth';

function App() {
  return (
    <div className="App">
     <h1>Products</h1>
      <ProductAuth />
    </div>
  );
}

export default App;
