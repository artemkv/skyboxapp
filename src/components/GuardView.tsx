import { AppEvent, EventType } from "../events";
import { Dispatch } from "../hooks/useReducer";
import "./GuardView.css";
import { memo } from "react";

interface GuardViewProps {
    inputLength: number;
    dispatch: Dispatch<AppEvent>;
}

const GuardView: React.FC<GuardViewProps> = memo((props) => {
    const inputLength = props.inputLength;
    const dispatch = props.dispatch;

    const pattern = "*".repeat(inputLength);

    const onKeyPressed = (key: string) => {
        dispatch({
            type: EventType.GuardInputKeyPressed,
            key
        });
    }

    return <div className="guard-container">
        <div className="guard-pattern">
            {inputLength > 0 ?
                pattern :
                <span className="guard-pattern-placeholder">*</span>}
        </div>
        <div className="guard-keypad">
            <div className="grid-cell-1-1 guard-key-button" onClick={() => onKeyPressed('1')}>1</div>
            <div className="grid-cell-1-2 guard-key-button" onClick={() => onKeyPressed('2')}>2</div>
            <div className="grid-cell-1-3 guard-key-button" onClick={() => onKeyPressed('3')}>3</div>
            <div className="grid-cell-2-1 guard-key-button" onClick={() => onKeyPressed('4')}>4</div>
            <div className="grid-cell-2-2 guard-key-button" onClick={() => onKeyPressed('5')}>5</div>
            <div className="grid-cell-2-3 guard-key-button" onClick={() => onKeyPressed('6')}>6</div>
            <div className="grid-cell-3-1 guard-key-button" onClick={() => onKeyPressed('7')}>7</div>
            <div className="grid-cell-3-2 guard-key-button" onClick={() => onKeyPressed('8')}>8</div>
            <div className="grid-cell-3-3 guard-key-button" onClick={() => onKeyPressed('9')}>9</div>
            <div className="grid-cell-4-1 guard-key-button" onClick={() => onKeyPressed('C')}>C</div>
            <div className="grid-cell-4-2 guard-key-button" onClick={() => onKeyPressed('0')}>0</div>
            <div className="grid-cell-4-3 guard-key-button" onClick={() => onKeyPressed('#')}>#</div>
        </div>
    </div>
});

export default GuardView;