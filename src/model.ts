// Config

export interface AwsConfig {
    region: string;
    accessKey: string;
    secretKey: string;
}

export interface SkyboxConfig {
    awsConfig: AwsConfig,
    bucket: string;
    deviceId: string;
    secret: string;
}

export interface AppConfig {
    pinCode: string;
    skyboxConfigs: SkyboxConfig[];
}

export const EmptyAppConfig: AppConfig = {
    pinCode: "",
    skyboxConfigs: [{
        awsConfig: {
            region: "",
            accessKey: "",
            secretKey: "",
        },
        bucket: "",
        deviceId: "",
        secret: ""
    }]
}

// File tree

export enum TreeNodeType {
    Folder,
    File,
};

export interface FileTreeNode_Folder {
    type: TreeNodeType.Folder;
    name: string;
    fullPath: string[];
    nodes: FileTreeNode[];
}

export interface FileTreeNode_File {
    type: TreeNodeType.File;
    name: string;
    fullPath: string[];
    size: number;
    objectKey: string;
}

export type FileTreeNode =
    | FileTreeNode_Folder
    | FileTreeNode_File;

// Folder meta

export interface FolderMetaItem {
    path: string;
    size: number;
    hash: string;
}

export interface FolderMeta {
    items: FolderMetaItem[];
}

// File meta

export interface FileMeta {
    fileNonce: string;
    fileEncryptionKeyEncrypted: string;
    fileEncryptionKeyNonce: string;
}

// Route

export enum RouteType {
    Default,
    FolderView,
}

export interface RouteDefault {
    type: RouteType.Default;
}

export interface RouteFolderView {
    type: RouteType.FolderView;
    folderPath: string;
}

export type Route = RouteDefault | RouteFolderView;

export const DefaultRoute: RouteDefault = {
    type: RouteType.Default
}

// View

export enum ViewType {
    FolderView,
    FilePreview,
}

export interface ViewFolderView {
    type: ViewType.FolderView;
    folder?: FileTreeNode_Folder;
    pendingProgress: boolean;
}

export interface ViewFilePreview {
    type: ViewType.FilePreview;
    folder?: FileTreeNode_Folder;
    content?: string;
}

export type CurrentView = ViewFolderView | ViewFilePreview;

// In app state

export enum InAppState {
    AppConfigLoading,
    AppConfigLoadingFailed,
    AppConfigSaving,
    AppConfigSavingFailed,
    AppConfigGuard,
    AppConfigEditor,
    FolderMetaLoading,
    FolderMetaLoadingFailed,
    Ready,
};

export interface InAppState_AppConfigLoading {
    state: InAppState.AppConfigLoading;
}

export interface InAppState_AppConfigLoadingFailed {
    state: InAppState.AppConfigLoadingFailed;
    err: string;
}

export interface InAppState_AppConfigSaving {
    state: InAppState.AppConfigSaving;
}

export interface InAppState_AppConfigSavingFailed {
    state: InAppState.AppConfigSavingFailed;
    appConfig: AppConfig;
    err: string;
}

export interface InAppState_AppConfigGuard {
    state: InAppState.AppConfigGuard;
    appConfig: AppConfig;
    input: string;
}

export interface InAppState_AppConfigEditor {
    state: InAppState.AppConfigEditor;
    appConfig: AppConfig;
}

export interface InAppState_FolderMetaLoading {
    state: InAppState.FolderMetaLoading;
    appConfig: AppConfig;
    currentDeviceId: string;
    currentDeviceConfig: SkyboxConfig;
}

export interface InAppState_FolderMetaLoadingFailed {
    state: InAppState.FolderMetaLoadingFailed;
    appConfig: AppConfig;
    err: string;
}

export interface InAppState_Ready {
    state: InAppState.Ready;
    appConfig: AppConfig;
    currentDeviceId: string;
    currentDeviceConfig: SkyboxConfig;
    fileTree: FileTreeNode;
    view: CurrentView;
    errors: string[];
}

export type InAppStateCurrent =
    | InAppState_AppConfigLoading
    | InAppState_AppConfigLoadingFailed
    | InAppState_AppConfigSaving
    | InAppState_AppConfigSavingFailed
    | InAppState_AppConfigGuard
    | InAppState_AppConfigEditor
    | InAppState_FolderMetaLoading
    | InAppState_FolderMetaLoadingFailed
    | InAppState_Ready;

// App state

export type AppState = {
    // Last command issued
    commandSeq: number;
    route: Route;
    inAppState: InAppStateCurrent;
};

// Initial state

export const IntialState: AppState = {
    commandSeq: 0,
    route: DefaultRoute,
    inAppState: {
        state: InAppState.AppConfigLoading
    },
};