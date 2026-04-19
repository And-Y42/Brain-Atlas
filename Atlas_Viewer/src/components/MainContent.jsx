import { React, useRef } from "react"
import BrainViewer from "./Brain_Viewer"

function MainContent({ onLogout}) {
    return (
        <div>
            <h1>test</h1>
            <BrainViewer />
            <button onClick={onLogout}>
                Log Out
            </button>
        </div>
    )
}

export default MainContent