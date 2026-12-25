import './HomePage.css';
import { EmptyAppConfig, InAppState, InAppStateCurrent, ViewType } from '../model';
import { Dispatch } from '../hooks/useReducer';
import { AppEvent, EventType } from '../events';
import ProgressIndicator from '../components/ProgressIndicator';
import FolderView from '../components/FolderView';
import ConfigView from '../components/ConfigView';
import TextPreview from '../components/TextPreview';
import { settingsOutline } from 'ionicons/icons';
import { IonIcon } from '@ionic/react';
import GuardView from '../components/GuardView';
import DeviceSelector from '../components/DeviceSelector';

interface HomePageProps {
  inAppState: InAppStateCurrent;
  dispatch: Dispatch<AppEvent>;
}

// TODO: show (state.folderMeta.errors) somehow
const HomePage: React.FC<HomePageProps> = (props) => {
  const inAppState = props.inAppState;
  const dispatch = props.dispatch;

  if (inAppState.state == InAppState.AppConfigLoading ||
    inAppState.state == InAppState.FolderMetaLoading ||
    inAppState.state == InAppState.AppConfigSaving
  ) {
    return <ProgressIndicator />
  }

  if (inAppState.state == InAppState.AppConfigLoadingFailed ||
    inAppState.state == InAppState.AppConfigSavingFailed
  ) {
    return <ConfigView appConfig={EmptyAppConfig} dispatch={dispatch} />
  }

  if (inAppState.state == InAppState.AppConfigGuard) {
    return <GuardView inputLength={inAppState.input.length} dispatch={dispatch} />
  }

  if (inAppState.state == InAppState.AppConfigEditor) {
    // TODO: pass real config
    return <ConfigView appConfig={inAppState.appConfig} dispatch={dispatch} />;
  }

  if (inAppState.state == InAppState.Ready &&
    inAppState.view.type == ViewType.FilePreview) {
    if (inAppState.view.content) {
      return <TextPreview content={inAppState.view.content} dispatch={dispatch} />
    }
  }

  let content = <div></div>;

  // TODO: better error view
  if (inAppState.state == InAppState.FolderMetaLoadingFailed
  ) {
    content = <div className='error-view'>ERROR: {inAppState.err}</div>;
  } else {
    const folder = inAppState.view.folder;
    if (!folder) {
      return <div className='error-view'>404 Not found</div>
    }

    let showProgress = false;
    if (inAppState.view.type == ViewType.FolderView && inAppState.view.pendingProgress) {
      showProgress = true;
    }
    if (inAppState.view.type == ViewType.FilePreview && !inAppState.view.content) {
      showProgress = true;
    }

    content = <FolderView
      pendingDownload={showProgress}
      folder={folder}
      dispatch={dispatch} />;
  }

  const deviceIds = inAppState.appConfig.skyboxConfigs.map(x => x.deviceId);

  const onSettingsClick = () => {
    dispatch({
      type: EventType.AppConfigEditRequested,
    });
  };

  // TODO: rename pendingDownload
  return <div className='home-container'>
    <div className="home-header">
      <div className="header-panel-left">
        {inAppState.state == InAppState.Ready ?
          <DeviceSelector deviceId={inAppState.currentDeviceId} deviceIds={deviceIds} dispatch={dispatch} />
          : null}
      </div>
      <div className="header-panel-right">
        <button className="header-icon-container" onClick={onSettingsClick}>
          <IonIcon className="header-icon" icon={settingsOutline} />
        </button>
      </div>

    </div>
    <div className="home-content">
      {content}
    </div>
    <div className="home-footer"></div>
  </div>;
};

export default HomePage;