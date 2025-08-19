import { types } from "../types/types";

export const authReducer = (state= {}, action) => {

    switch (action.type) {
        case types.login:
            return action.payload
            break;
        case types.logout:
            return {}
            break;
        default:
            return state;
    }
}