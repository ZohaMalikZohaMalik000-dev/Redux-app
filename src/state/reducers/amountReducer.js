const amountReducer = (state = 0, action) => {
    if (action.type === 'DEPOSIT') {
        return state + action.payload;
    } 
    else if (action.type === 'WITHDRAW') {
        return state - action.payload;
    }
    // else{
    // else if (action.type === 'bankrupt') {
    //     return state = 0
    // }
    return state;
    // }
};
export default amountReducer;