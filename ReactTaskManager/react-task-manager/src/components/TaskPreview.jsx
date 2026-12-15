import { useWatch } from "react-hook-form";

export default function TaskPreview({control}){
    const [title, priority, status] = useWatch({
        control,
        name:["title","priority","status"]
    })

    return (
        <>
        <p>{title}</p>
        <p>{priority}</p>
        <p>{status}</p>
        </>
    );
}