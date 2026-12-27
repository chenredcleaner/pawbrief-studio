import { App } from "./script.js";
class SiteActions{
 static registerActions(a){a.register(SiteActions.read());a.register(SiteActions.set());a.register(SiteActions.submit())}
 static read(){return{name:"get_studio_state",description:"Read packages, styles, current brief, quote, version and limits. Call before answering about packages or price, and again each turn.",effect:"read",inputSchema:{type:"object",properties:{},additionalProperties:false},execute:()=>App.page.getState()}}
 static set(){return{name:"set_brief",description:"Update the visible pet brief when visitor asks. Returns updated brief and quote. Does not submit.",effect:"write",inputSchema:{type:"object",additionalProperties:false,properties:{petName:{type:"string"},species:{type:"string",enum:["cat","dog","other"]},packageId:{type:"string",enum:App.page.catalogIds()},style:{type:"string",enum:["new-year","birthday","office","dance"]},line:{type:"string"},deadlineDays:{type:"integer",minimum:1,maximum:14}}},execute:a=>App.page.setBrief(a)}}
 static submit(){return{name:"submit_demo_request",description:"Submit demo request for current brief. First call website_get_studio_state this turn for version. Browser asks visitor to confirm. No payment.",effect:"irreversible",inputSchema:{type:"object",additionalProperties:false,required:["customerName","expectedVersion"],properties:{customerName:{type:"string",minLength:1,maxLength:80},expectedVersion:{type:"integer",minimum:0}}},execute:a=>App.page.submitRequest(a)}}
}
export const registerActions=SiteActions.registerActions;
