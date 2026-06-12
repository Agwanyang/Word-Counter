import { useRef, useState } from "react";

export const Counter = () => {
    const [charLength, SetCharLength] = useState(0);
    const [wordLength, SetWordLength] = useState(0);

    const textRef = useRef();

    const handleCount = () => {
        const value = textRef.current.value;
        SetCharLength(value.length);
        value.length ? SetWordLength(value.trim().split(" ").length) : SetWordLength(0);
    };

    const handleButton = () => {
        textRef.current.value = "";
        handleCount();
    }

    return (
        <section className="counter">
            <textarea onChange={handleCount} ref={textRef} data-testid="textArea" placeholder="Type or paste your text">

            </textarea>

            <button onClick={handleButton} data-testid="clearBtn" disabled={charLength ? "" : "disabled"}>
                Clear
            </button>

            <p className="result">
                <span data-testid="charLength" >Character: {charLength} </span>
                <span data-testid="wordLegth" > Word: {wordLength} </span>
            </p>
        </section>
    )
}