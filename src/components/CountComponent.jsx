import { useContext } from "react";
import { CountContext } from "../contexts/CountContext.jsx";

function CountComponent() {
    const { count } = useContext(CountContext);

    return <p>{count}</p>;
}

export default CountComponent;
