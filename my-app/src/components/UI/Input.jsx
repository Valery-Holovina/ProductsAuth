import './Input.css';

const isInvalid = ({valid, touched, shouldValidate}) =>{
    return !valid && touched && shouldValidate;
}

const Input = (props) =>{

    const htmlFor = `${props.type}-${Math.random()}`;
    const InputType = props.type || 'text';

    return(
        <div className='Input'>
            <label htmlFor={htmlFor}>{props.label}</label>
            <input 
                id={htmlFor}
                type={InputType}
                value={props.value}
                onChange={props.onChange}
            
            />
            {
                isInvalid(props) ? <span className='error'>{props.errorMessage || 'error'}</span> : null
            }

        </div>
    )
}

export default Input;