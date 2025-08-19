import {useState} from 'react';


function ToggleViewer() {
    const [isVisible, setIsVisible] = useState(true);
     const toggle = () => setIsVisible(!isVisible);

    const divStyle = {
        textAlign: "center",
        marginTop: "2rem"
    };

    const innerDivStyle = {
        marginTop: "1rem",
        border: "1px solid #ccc",
    }



    return (
        <div style={divStyle}>
            <button onClick={toggle}>"Toggle App Button</button>
            {isVisible && (
                <div style={innerDivStyle}>
                    <p>
                        "This message is conditionally rendered."
                    </p>
                </div>
            )}
        </div>
    );
}

function App() {
    return (
        <div>
            <h1>Toggle App Viewer</h1>
            <ToggleViewer/>
        </div>
    );
}

export default App;