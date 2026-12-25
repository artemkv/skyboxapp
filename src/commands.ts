import { LoadAppConfig } from "./commands/loadAppConfig";
import { AppEvent } from "./events";
import { Command } from "./hooks/useReducer";
import { AppConfig, FileTreeNode_File, SkyboxConfig } from "./model";

export enum CommandType {
    DoNothing,
    DoMany,

    HistoryPushState,
    HistoryReplaceState,
    HistoryGoForward,
    HistoryGoBack,

    LoadAppConfig,
    SaveAppConfig,

    LoadFolderMeta,

    DownloadFile,
    OpenFile,
    ReadeFileContent
}

export interface DoNothingCommand extends Command<AppEvent> {
    type: CommandType.DoNothing;
}

// History

export interface HistoryPushStateCommand extends Command<AppEvent> {
    type: CommandType.HistoryPushState;
    path: string;
}

export interface HistoryReplaceStateCommand extends Command<AppEvent> {
    type: CommandType.HistoryReplaceState;
    path: string;
}

export interface HistoryGoForwardCommand extends Command<AppEvent> {
    type: CommandType.HistoryGoForward;
}

export interface HistoryGoBackCommand extends Command<AppEvent> {
    type: CommandType.HistoryGoBack;
}

// end of: History

export interface DoManyCommand extends Command<AppEvent> {
    type: CommandType.DoMany;
    commands: AppCommand[];
}

export interface LoadAppConfigCommand extends Command<AppEvent> {
    type: CommandType.LoadAppConfig;
}

export interface SaveAppConfigCommand extends Command<AppEvent> {
    type: CommandType.SaveAppConfig;
    appConfig: AppConfig;
}

export interface LoadFolderMetaCommand extends Command<AppEvent> {
    type: CommandType.LoadFolderMeta;
    config: SkyboxConfig;
}

export interface DownloadFileCommand extends Command<AppEvent> {
    type: CommandType.DownloadFile;
    config: SkyboxConfig;
    fileNode: FileTreeNode_File;
}

export interface OpenFileCommand extends Command<AppEvent> {
    type: CommandType.OpenFile;
    localPath: string;
}

export interface ReadeFileContentCommand extends Command<AppEvent> {
    type: CommandType.ReadeFileContent;
    localPath: string;
}

export type AppCommand =
    | DoNothingCommand
    | DoManyCommand
    | HistoryPushStateCommand
    | HistoryReplaceStateCommand
    | HistoryGoForwardCommand
    | HistoryGoBackCommand
    | LoadAppConfigCommand
    | SaveAppConfigCommand
    | LoadFolderMetaCommand
    | DownloadFileCommand
    | OpenFileCommand
    | ReadeFileContentCommand;

export const DoNothing: DoNothingCommand = {
    seq: -1,
    type: CommandType.DoNothing,
    execute: () => { },
};

export const DoMany = (seq: number, commands: AppCommand[]): DoManyCommand => ({
    seq,
    type: CommandType.DoMany,
    commands,
    execute: async (dispatch) => {
        commands.forEach((c) => c.execute(dispatch));
    },
});

// Initial command

export const InitialCommand = LoadAppConfig(0);
