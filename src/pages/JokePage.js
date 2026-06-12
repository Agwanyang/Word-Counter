import { Header } from "../components/Header";
import { Joke } from "../components/Joke";

export function JokePage() {
    return (
        <main>
            <Header heading="ChuckNorris Jokes" subHeading="Free JSON API for hand curate" />
            <Joke />
        </main>
    );
}