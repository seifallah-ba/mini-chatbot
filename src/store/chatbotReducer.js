export const initialState = {
    messages: [{
        id: Date.now(),
        role: 'bot',
        content: 'hello there!',
        createdAt: Date.now(),

    }],
    loading: false,
    error: null
};

export function chatReducer(state, action) {
    switch (action.type) {
        case "ADD_MESSAGE":
            return {
                ...state,
                messages: [...state.messages, action.payload],
                error: null
            };
        case "UPDATE_MESSAGE":
            return {
                ...state,
                messages: state.messages.map((msg) =>
                    msg.id === action.payload.id
                        ? { ...msg, content: action.payload.content }
                        : msg
                ),
            };
        case "SET_LOADING":
            return { ...state, loading: action.payload };

        case "SET_ERROR":
            return {
                ...state,
                error: action.payload,
                messages: [...state.messages.slice(0, -1)],
            };

        default:
            return state;
    }
}