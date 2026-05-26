import React, {Component} from 'react';
import Input from '../../components/UI/Input'
import './ProductAuth.css'



export default class ProductAuth extends Component{
    state = {
        isFormValid: false,
        productsArray: [],
        formControls:{
            title:{
                value: '',
                type: 'text',
                label: 'Title',
                errorMessage: 'Enter proper title!',
                valid: false,
                touched: false,
                validation:{
                    required: true,
                    minLength: 7
                }
            },
            brand:{
                value: '',
                type: 'text',
                label: 'Brand',
                errorMessage: 'Enter proper brand!',
                valid: false,
                touched: false,
                validation:{
                    required: true,
                    minLength: 5

                }

            },
            productType:{
                value: '',
                type: 'text',
                label: 'ProductType',
                errorMessage: 'Enter proper type of the product!',
                valid: false,
                touched: false,
                validation:{
                    required: true,
                    minLength: 6
                }

            },
            price:{
                value: '',
                type: 'number',
                min: '0',
                label: 'Price',
                errorMessage: 'Price can not be negative!',
                valid: false,
                touched: false,
                validation:{
                    required: true
                }
            },
            description:{
                value: '',
                type: 'text',
                label: 'Description',
                valid: true
                
            }

            }
        }


        validateControl (type, value, validation){
            if(!validation){
                return true;
            }

            let isValid = true;
            if(validation.required){
                if(type== 'number'){
                    isValid = Number(value) >= 0 && isValid
                }else{
                    isValid = value.toString().trim() !== '' && isValid;
                }
            }

            if(validation.minLength){
                isValid = value.length >= validation.minLength && isValid
            }

            return isValid;
        }
        onChangeHandler = (event, controlName) =>{
            const formControls = {...this.state.formControls};
            const control = {...formControls[controlName]};

            control.value = event.target.value
            control.valid = this.validateControl(control.type, control.value, control.validation)
            control.touched = true

            formControls[controlName] = control;

            let isFormValid = true;

            Object.keys(formControls).forEach(name => {
                isFormValid = formControls[name].valid && isFormValid;
            })
            this.setState({
                formControls,
                isFormValid
            })
        }

        addProduct = (event) =>{
            const newProduct = {};

            Object.keys(this.state.formControls).forEach(name => {
                newProduct[name] = this.state.formControls[name].value
            })
               
            
        this.setState(prevState => {
        const updatedProducts = [...prevState.productsArray, newProduct];

        console.log('All products:', updatedProducts);

          const resetFormControls = { ...prevState.formControls };

        Object.keys(resetFormControls).forEach(name => {
            resetFormControls[name] = {
                ...resetFormControls[name],
                value: '',
                touched: false,
                valid: name === 'description' ? true : false 
            };
        });


        return {
            productsArray: updatedProducts,
            formControls: resetFormControls,
            isFormValid: false
        };
    });
             

        }


        deleteProduct = (index) => {
            this.setState(prevState => {
            const updatedProducts = [...prevState.productsArray];
            updatedProducts.splice(index, 1);

        return {
            productsArray: updatedProducts
        };
    });
};

        submitHandler = event =>{
            event.preventDefault();

            this.addProduct()
        }
        render(){
            return(
                <div className='ProductAuth'>
                    <h2>Product Auth</h2>

                    <form className='AuthForm' onSubmit={this.submitHandler}>
                        {
                            Object.keys(this.state.formControls).map((controlName, index) =>{
                                const control = this.state.formControls[controlName];
                                return(
                                    <Input
                                        key={index}
                                        type={control.type}
                                        label={control.label}
                                        errorMessage={control.errorMessage}
                                        valid={control.valid}
                                        touched={control.touched}
                                        value={control.value}
                                        onChange={event => this.onChangeHandler(event, controlName)}
                                        shouldValidate = {!!control.validation}
    
                                    
                                    ></Input>
                                    
                                )
                            }
                            )
                        }
                    <button type="submit" disabled={!this.state.isFormValid}>Add Product</button>
                    </form>

    <div className="ProductList">
    <h3>Products list:</h3>

    {this.state.productsArray.length === 0 ? (
        <p>No products yet</p>
    ) : (
        this.state.productsArray.map((product, index) => (
            <div key={index} className="ProductItem">
                <p><b>Title:</b> {product.title}</p>
                <p><b>Brand:</b> {product.brand}</p>
                <p><b>Type:</b> {product.productType}</p>
                <p><b>Price:</b> {product.price}</p>
                <p><b>Description:</b> {product.description}</p>
                <button onClick={() => this.deleteProduct(index)}> Delete</button>

                <hr />

            </div>
        ))
    )}
</div>
                </div>
            )
        }
    }
