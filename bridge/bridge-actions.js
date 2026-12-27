import { App } from "../script.js";
class BridgeActions{
 static registerActions(actions){actions.register({name:"get_studio_state",description:"Read public PawBrief packages, styles and limits. Changes nothing.",effect:"read",availability:"bridge",callerOrigins:["*"],inputSchema:{type:"object",properties:{},additionalProperties:false},execute:()=>App.page.getState()})}
}
export const registerActions=BridgeActions.registerActions;
