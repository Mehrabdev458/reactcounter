import { ResetIcon } from "@radix-ui/react-icons";

export default function Reset({ setCount }){
    return(
        <button onClick={() => setCount(0)}>
            <ResetIcon />
        </button>
    );
}