import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { bindActionCreators } from 'redux';
import { actionCreators } from './state/index'; 
import { depositMoney } from './state/action-creators';


const Shop = () => {
    const dispatch = useDispatch();
    const balance = useSelector  ((state) => state.amount)
    // eslint-disable-next-line no-unused-vars
    const {withdrawMoney, depositMoney} = bindActionCreators(actionCreators, dispatch)
    
    return (
        <div>
            <h2>DEPOSIT/WITHDRAW MONEY</h2>
        <button className='btn btn-primary mx-2'onClick={()=>{withdrawMoney(100)}}>-</button>
        UPDATE Balance ({balance})
        <button className='btn btn-primary mx-2'onClick={()=>{depositMoney(100)}}>+</button>
        {/* <button className='btn btn-primary mx-2'onClick={()=>{action.withdrawMoney(100)}}>-</button>
        UPDATE Balance
        <button className='btn btn-primary mx-2'onClick={()=>{action.depositMoney(100)}}>+</button> */}
        
        {/* <button className='btn btn-primary mx-2'onClick={()=>{dispatch(actionCreators.withdrawMoney(100))}}>-</button>
        UPDATE Balance
        <button className='btn btn-primary mx-2'onClick={()=>{dispatch(actionCreators.depositMoney(100))}}>+</button> */}
        </div>
    )
    }

export default Shop
