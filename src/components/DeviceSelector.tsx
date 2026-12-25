import { IonSelect, IonSelectOption, SelectCustomEvent } from "@ionic/react";
import "./DeviceSelector.css";
import { memo } from "react";
import { Dispatch } from "../hooks/useReducer";
import { AppEvent, EventType } from "../events";

interface DeviceSelectorProps {
    deviceId: string;
    deviceIds: string[];
    dispatch: Dispatch<AppEvent>;
}

const DeviceSelector: React.FC<DeviceSelectorProps> = memo((props) => {
    const deviceId = props.deviceId;
    const deviceIds = props.deviceIds;
    const dispatch = props.dispatch;

    const onDeviceChange = (event: SelectCustomEvent<string>) => {
        const deviceId = event.detail.value as string;

        dispatch({
            type: EventType.ChangeDeviceRequested,
            deviceId
        });
    };

    return <div className='device-container'>
        <div className='device-dropdown'>
            <IonSelect
                interface="popover"
                value={deviceId}
                onIonChange={onDeviceChange}>
                {deviceIds.map(x => <IonSelectOption key={x} value={x}>{x}</IonSelectOption>)}
            </IonSelect>
        </div>
    </div>
});

export default DeviceSelector;