
import './App.css'
import Counter from './Counter'
import BatsMan from './batsmab'

function App() {

    function handleClick() {
        alert('i am click')
    }

    const clickHandle = () => {
        alert('clicked 2')
    }

    function sum(num) {
        alert(num + 5);
    }

    return (
        <>
            <h3>Vite + React</h3>
            <BatsMan></BatsMan>
            <Counter></Counter>
        </>
    )
}

export default App
