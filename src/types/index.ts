export type AppId = 'music'|'audio'|'settings'|'midi'|'recording'|'mixing'|'plugins'|'files'|'library'|'monitor'|'export'|'security'|'tour';
export interface Track { id:string; title:string; artist:string; album:string; artistKey:'JISOO'|'LISA'|'BLACKPINK'; videoId?:string; externalUrl:string; artwork:string; }
export interface WindowState { id:AppId; title:string; minimized:boolean; maximized:boolean; z:number; }
