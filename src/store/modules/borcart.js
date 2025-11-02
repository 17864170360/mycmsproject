const borcart = {
    state: {
        cartNum: 0,
        cardState: false
    },
    mutations: {
        SET_CART_NUM: (state, cartNum) => {
            state.cartNum = cartNum
        },
        SET_CARD_STATE: (state, cardState) => {
            state.cardState = cardState
        },
    }
}

export default borcart