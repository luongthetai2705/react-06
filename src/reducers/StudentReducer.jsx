import { students } from "../utils/datas"

export const initialState = {
    filterClass: "",
    showOnlyPassed: "",
    sortOrder: "",
    page: 1,
    students: students || []
}

export function studentReducer(state, action) {
    switch (action.type) {
        case "pagination":
            return { ...state, page: action.payload }
    }
}