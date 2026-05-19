export const initialState = {
    account: null,
    isAuthentiation: false,
    isLoading: true
}

export function authReducer(state, action) {
    switch (action.type) {
        case 'LOGIN':
            return { ...state, isAuthentiation: true }
        case 'LOGOUT':
            return { ...state, isAuthentiation: false }
        default: return state
    }
}

// Redux -> state management